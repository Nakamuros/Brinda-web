-- BRINDA · V12 · Zonas reales de Lucía (2026-11-30). Corre también en producción.
-- 12 distritos (los de Términos §5) con tarifa base S/ 10. El delivery final (hasta ~S/ 20 según zona, dirección
-- y hora) se confirma por WhatsApp y se registra al confirmar el pedido (final_delivery_fee, V11).
-- Solo desactiva (no borra): los pedidos antiguos siguen apuntando a sus distritos. Reversible desde el panel.

INSERT INTO delivery_zones (name, fee) VALUES ('Lima - Tarifa base', 10.00)
ON CONFLICT (name) DO UPDATE SET fee = EXCLUDED.fee, is_active = TRUE, updated_at = now();

INSERT INTO districts (zone_id, name)
SELECT z.id, d.name
FROM delivery_zones z
CROSS JOIN (VALUES
    ('La Victoria'),
    ('Lima (Cercado)'),
    ('Lince'),
    ('Magdalena del Mar'),
    ('Miraflores'),
    ('Pueblo Libre'),
    ('San Borja'),
    ('San Isidro'),
    ('San Luis'),
    ('San Miguel'),
    ('Santiago de Surco'),
    ('Surquillo')
) AS d(name)
WHERE z.name = 'Lima - Tarifa base'
ON CONFLICT (name) DO UPDATE SET zone_id = EXCLUDED.zone_id, is_active = TRUE;

-- El resto de distritos y las 3 zonas provisionales de V4 dejan de ofrecerse.
UPDATE districts SET is_active = FALSE
WHERE zone_id <> (SELECT id FROM delivery_zones WHERE name = 'Lima - Tarifa base') AND is_active;

UPDATE delivery_zones SET is_active = FALSE, updated_at = now()
WHERE name IN ('Zona 1 - Cercanos', 'Zona 2 - Medios', 'Zona 3 - Lejanos') AND is_active;
