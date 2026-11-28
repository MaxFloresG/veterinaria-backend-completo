package com.veterinaria.api.service;

import com.veterinaria.api.config.RecursoNoEncontradoException;
import com.veterinaria.api.config.ReglaNegocioException;
import com.veterinaria.api.dto.MovimientoRequestDTO;
import com.veterinaria.api.dto.ProductoRequestDTO;
import com.veterinaria.api.model.MovimientoInventario;
import com.veterinaria.api.model.Producto;
import com.veterinaria.api.repository.MovimientoInventarioRepository;
import com.veterinaria.api.repository.ProductoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InventarioService {
    private final ProductoRepository productoRepository;
    private final MovimientoInventarioRepository movimientoRepository;

    @Transactional(readOnly = true)
    public List<Producto> listarProductos() {
        return productoRepository.findAllByOrderByNombreAsc();
    }

    @Transactional
    public Producto registrarProducto(ProductoRequestDTO dto) {
        Producto producto = Producto.builder()
                .nombre(dto.getNombre().trim())
                .descripcion(dto.getDescripcion() == null || dto.getDescripcion().isBlank() ? null : dto.getDescripcion().trim())
                .stockActual(dto.getStockActual())
                .stockMinimo(dto.getStockMinimo())
                .precioUnitario(dto.getPrecioUnitario())
                .build();
        return productoRepository.save(producto);
    }

    @Transactional(readOnly = true)
    public List<MovimientoInventario> listarMovimientos(Long productoId) {
        if (productoId != null) {
            if (!productoRepository.existsById(productoId)) {
                throw new RecursoNoEncontradoException("Producto no encontrado con ID: " + productoId);
            }
            return movimientoRepository.findByProductoIdOrderByFechaMovimientoDesc(productoId);
        }
        return movimientoRepository.findAllByOrderByFechaMovimientoDesc();
    }

    @Transactional
    public MovimientoInventario registrarMovimiento(MovimientoRequestDTO dto) {
        Producto producto = productoRepository.findByIdForUpdate(dto.getProductoId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Producto no encontrado con ID: " + dto.getProductoId()));
        String tipo = dto.getTipo().trim().toUpperCase();
        int stockActual = producto.getStockActual();
        if ("ENTRADA".equals(tipo)) {
            producto.setStockActual(Math.addExact(stockActual, dto.getCantidad()));
        } else if ("SALIDA".equals(tipo)) {
            if (stockActual < dto.getCantidad()) {
                throw new ReglaNegocioException("Stock insuficiente para realizar la salida. Disponible: " + stockActual);
            }
            producto.setStockActual(stockActual - dto.getCantidad());
        } else {
            throw new ReglaNegocioException("Tipo de movimiento inválido. Debe ser ENTRADA o SALIDA.");
        }
        boolean alerta = producto.getStockActual() <= producto.getStockMinimo();
        MovimientoInventario movimiento = MovimientoInventario.builder()
                .producto(producto)
                .tipo(tipo)
                .cantidad(dto.getCantidad())
                .fechaMovimiento(LocalDateTime.now())
                .alertaStockBajo(alerta)
                .build();
        productoRepository.save(producto);
        return movimientoRepository.save(movimiento);
    }
}
