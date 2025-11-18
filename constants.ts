import { Provider, Product, Pedido, ProductDefinition, SolicitudCotizacion, OrdenCompra, HorarioOcupado, Incidencia } from './types';

export const PRODUCT_TYPES: string[] = [
    'Herramientas Manuales',
    'Herramientas Eléctricas',
    'Pinturas y Acabados',
    'Tornillería y Fijaciones',
    'Materiales de Construcción',
    'Electricidad',
    'Gasfitería',
];

export const UNIDADES_DE_MEDIDA: string[] = [
    'UNIDAD', 'PAQUETE', 'SACO', 'CAJA', 'ROLLO', 'LATA', 'BOTELLA', 'm', 'Kg', 'L', 'm²',
];

export const PRODUCTS: ProductDefinition[] = [
    { nombre: 'Fierro Corrugado 1/4" x 9m', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Varillas Corrugadas', marca: 'Aceros Arequipa', unidad: 'Unidad' },
    { nombre: 'Fierro Corrugado 3/8" x 9m', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Varillas Corrugadas', marca: 'Aceros Arequipa', unidad: 'Unidad' },
    { nombre: 'Fierro Corrugado 1/2" x 9m', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Varillas Corrugadas', marca: 'Aceros Arequipa', unidad: 'Unidad' },
    { nombre: 'Alambre Negro Recocido N°16', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Alambres', marca: 'Genérico', unidad: 'Rollo 1kg' },
    { nombre: 'Taladro Percutor 500W 220V', rubro: 'Herramientas', familia: 'Herramientas Eléctricas', clase: 'Taladros', marca: 'Bosch', unidad: 'Unidad' },
    { nombre: 'Taladro Inalámbrico 18V', rubro: 'Herramientas', familia: 'Herramientas Eléctricas', clase: 'Taladros', marca: 'Makita', unidad: 'Unidad' },
    { nombre: 'Martillo de Carpintero', rubro: 'Herramientas', familia: 'Herramientas Manuales', clase: 'Martillos', marca: 'Stanley', unidad: 'Unidad' },
    { nombre: 'Grifo Monocomando Cromado Pico Alto', rubro: 'Plomería', familia: 'Grifería', clase: 'Grifos de Cocina', marca: 'Vainsa', unidad: 'Unidad' },
    { nombre: 'Pintura Látex Blanco', rubro: 'Pinturas y Acabados', familia: 'Pinturas', clase: 'Látex', marca: 'CPP', unidad: 'Galón' },
    { nombre: 'Tornillos para Madera 1"', rubro: 'Fijaciones', familia: 'Tornillería', clase: 'Tornillos para Madera', marca: 'Genérico', unidad: 'Caja x 100' },
    { nombre: 'Bolsa de Cemento Sol', rubro: 'Materiales de Construcción', familia: 'Cementos y Morteros', clase: 'Cemento Portland', marca: 'Sol', unidad: 'Bolsa 42.5kg' },
    { nombre: 'Cable Eléctrico Indeco #14', rubro: 'Electricidad', familia: 'Cables Eléctricos', clase: 'Cable THW', marca: 'Indeco', unidad: 'Rollo 100m' },
    { nombre: 'Tubo PVC 1/2 pulg.', rubro: 'Plomería', familia: 'Tuberías y Conexiones', clase: 'Tuberías PVC', marca: 'Matusita', unidad: 'Tira 3m' },
];


export const PRODUCTS_DATA: Product[] = [
  {
    id_producto: 'PROD-01',
    nombre: 'Martillo de Carpintero',
    rubro: 'Herramientas',
    familia: 'Herramientas Manuales',
    clase: 'Martillos',
    marca: 'Stanley',
    unidad: 'UNIDAD',
    precio_base: '25.00',
  },
  {
    id_producto: 'PROD-02',
    nombre: 'Taladro Percutor 1/2"',
    rubro: 'Herramientas',
    familia: 'Herramientas Eléctricas',
    clase: 'Taladros',
    marca: 'Bosch',
    unidad: 'UNIDAD',
    precio_base: '250.00',
  },
  {
    id_producto: 'PROD-03',
    nombre: 'Pintura Látex Blanco',
    rubro: 'Pinturas y Acabados',
    familia: 'Pinturas',
    clase: 'Látex',
    marca: 'CPP',
    unidad: 'LATA',
    precio_base: '45.00',
  },
  {
    id_producto: 'PROD-04',
    nombre: 'Tornillos para Madera 1"',
    rubro: 'Fijaciones',
    familia: 'Tornillería',
    clase: 'Tornillos para Madera',
    marca: '',
    unidad: 'CAJA',
    precio_base: '8.50',
  },
  {
    id_producto: 'PROD-05',
    nombre: 'Bolsa de Cemento Sol',
    rubro: 'Materiales de Construcción',
    familia: 'Cementos',
    clase: 'Portland',
    marca: 'Sol',
    unidad: 'SACO',
    precio_base: '28.00',
  },
];


export const PROVIDERS_DATA: Provider[] = [
  {
    id: 'PROV-01',
    nombre: 'Aceros Arequipa',
    ruc: '20100035310',
    contacto: '998877665',
    razonSocial: 'Corporación Aceros Arequipa S.A.',
    direccion: 'Av. Enrique Meiggs 297, P.I. de Pisco',
    correo: 'ventas@aasa.com.pe',
    telefono: '998877665',
    whatsapp: '998877665',
    productos: [
      { producto: 'Fierro Corrugado 1/4" x 9m', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Varillas Corrugadas', marca: 'Aceros Arequipa', unidad: 'Unidad', precioUnitario: '15.50' },
      { producto: 'Fierro Corrugado 3/8" x 9m', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Varillas Corrugadas', marca: 'Aceros Arequipa', unidad: 'Unidad', precioUnitario: '34.80' },
    ],
  },
  {
    id: 'PROV-02',
    nombre: 'Stanley Tools Perú',
    ruc: '20552736125',
    contacto: '911223344',
    razonSocial: 'Black & Decker del Perú S.A.',
    direccion: 'Av. El Derby 254, Santiago de Surco',
    correo: 'contacto@stanleytools.pe',
    telefono: '911223344',
    whatsapp: '911223344',
    productos: [
      { producto: 'Martillo de Carpintero', rubro: 'Herramientas', familia: 'Herramientas Manuales', clase: 'Martillos', marca: 'Stanley', unidad: 'Unidad', precioUnitario: '22.00' },
      { producto: 'Taladro Percutor 500W 220V', rubro: 'Herramientas', familia: 'Herramientas Eléctricas', clase: 'Taladros', marca: 'Stanley', unidad: 'Unidad', precioUnitario: '235.00' },
      { producto: 'Tornillos para Madera 1"', rubro: 'Fijaciones', familia: 'Tornillería', clase: 'Tornillos para Madera', marca: 'Stanley', unidad: 'Caja x 100', precioUnitario: '8.00' },
    ],
  },
  {
    id: 'PROV-03',
    nombre: 'ACEROS DEL NORTE',
    ruc: '20456789123',
    contacto: '987654321',
    razonSocial: 'Aceros del Norte S.A.C.',
    direccion: 'Av. Industrial 123, Trujillo',
    correo: 'contacto@acerosdelnorte.com',
    telefono: '987654321',
    whatsapp: '987654321',
    productos: [
      { producto: 'Cable Eléctrico Indeco #14', rubro: 'Electricidad', familia: 'Cables Eléctricos', clase: 'Cable THW', marca: 'Indeco', unidad: 'Rollo 100m', precioUnitario: '180.00' },
      { producto: 'Tubo PVC 1/2 pulg.', rubro: 'Plomería', familia: 'Tuberías y Conexiones', clase: 'Tuberías PVC', marca: 'Matusita', unidad: 'Tira 3m', precioUnitario: '9.50' },
      { producto: 'Alambre Negro Recocido N°16', rubro: 'Materiales de Construcción', familia: 'Aceros de Construcción', clase: 'Alambres', marca: 'Genérico', unidad: 'Rollo 1kg', precioUnitario: '6.50' },
    ],
  },
   {
    id: 'PROV-04',
    nombre: 'Aceros del Sur',
    ruc: '20123456789',
    contacto: '912345678',
    razonSocial: 'Aceros del Sur S.A.',
    direccion: 'Av. El Sol 456, Arequipa',
    correo: 'ventas@acerosdelsur.com',
    telefono: '912345678',
    whatsapp: '912345678',
    productos: [],
  },
];

export const PEDIDOS_DATA: Pedido[] = [
    {
        id_pedido: 'PA-01',
        fecha_pedido: '28-07-2024',
        hora_pedido: '09:30',
        estado_pedido: 'Atendido',
        empleadoGenerador: {
            nombre: 'Carlos Santana',
            area: 'Almacén',
        },
        productos: [
            {
                nombre_producto: 'Bolsa de Cemento Sol',
                cantidad_requerida: 200,
                fecha_requerida: '01-08-2024',
                unidad_medida: 'Bolsa 42.5kg',
                tipo_destino: 'Interno',
                direccion: '',
            },
            {
                nombre_producto: 'Tubo PVC 1/2 pulg.',
                cantidad_requerida: 50,
                fecha_requerida: '02-08-2024',
                unidad_medida: 'Tira 3m',
                tipo_destino: 'Interno',
                direccion: '',
            },
        ],
    },
    {
        id_pedido: 'PA-02',
        fecha_pedido: '29-07-2024',
        hora_pedido: '11:00',
        estado_pedido: 'En Proceso',
        empleadoGenerador: {
            nombre: 'Ana Jimenez',
            area: 'Ventas',
        },
        productos: [
            {
                nombre_producto: 'Pintura Látex Blanco',
                cantidad_requerida: 25,
                fecha_requerida: '02-08-2024',
                unidad_medida: 'Galón',
                tipo_destino: 'Externo',
                direccion: 'Av. La Marina 2045, San Miguel',
            },
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 5,
                fecha_requerida: '02-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
            },
        ],
    },
    {
        id_pedido: 'PA-03',
        fecha_pedido: '29-07-2024',
        hora_pedido: '14:15',
        estado_pedido: 'Pendiente',
        empleadoGenerador: {
            nombre: 'Luis Gonzales',
            area: 'Ventas',
        },
        productos: [
            {
                nombre_producto: 'Taladro Percutor 1/2"',
                cantidad_requerida: 5,
                fecha_requerida: '05-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Externo',
                direccion: 'Av. El Sol 123, Cusco',
            },
            {
                nombre_producto: 'Tornillos para Madera 1"',
                cantidad_requerida: 10,
                fecha_requerida: '05-08-2024',
                unidad_medida: 'Caja x 100',
                tipo_destino: 'Externo',
                direccion: 'Av. El Sol 123, Cusco',
            },
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 2,
                fecha_requerida: '06-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
            },
        ],
    },
    {
        id_pedido: 'PA-04',
        fecha_pedido: '30-07-2024',
        hora_pedido: '10:00',
        estado_pedido: 'Revisado',
        empleadoGenerador: {
            nombre: 'Carlos Santana',
            area: 'Almacén',
        },
        productos: [
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 15,
                fecha_requerida: '04-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
                estado_item: 'En Cotización',
            },
            {
                nombre_producto: 'Taladro Percutor 1/2"',
                cantidad_requerida: 3,
                fecha_requerida: '03-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
                estado_item: 'En Cotización',
            },
        ],
    },
    {
        id_pedido: 'PA-05',
        fecha_pedido: '31-07-2024',
        hora_pedido: '08:45',
        estado_pedido: 'Cancelado',
        empleadoGenerador: {
            nombre: 'Carlos Santana',
            area: 'Almacén',
        },
        productos: [
            {
                nombre_producto: 'Tornillos para Madera 1"',
                cantidad_requerida: 50,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Caja x 100',
                tipo_destino: 'Interno',
                direccion: '',
            },
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 10,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
            }
        ],
    },
    {
        id_pedido: 'PA-06',
        fecha_pedido: '31-07-2024',
        hora_pedido: '15:20',
        estado_pedido: 'Atendido',
        empleadoGenerador: {
            nombre: 'Ana Jimenez',
            area: 'Ventas',
        },
        productos: [
            {
                nombre_producto: 'Bolsa de Cemento Sol',
                cantidad_requerida: 300,
                fecha_requerida: '08-08-2024',
                unidad_medida: 'Bolsa 42.5kg',
                tipo_destino: 'Externo',
                direccion: 'Av. Arequipa 5040, Miraflores',
            },
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 10,
                fecha_requerida: '08-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Externo',
                direccion: 'Av. Arequipa 5040, Miraflores',
            },
        ],
    },
    {
        id_pedido: 'PA-07',
        fecha_pedido: '01-08-2024',
        hora_pedido: '10:00',
        estado_pedido: 'Pendiente',
        empleadoGenerador: {
            nombre: 'Maria Lopez',
            area: 'Proyectos',
        },
        productos: [
            {
                nombre_producto: 'Taladro Inalámbrico 18V',
                cantidad_requerida: 2,
                fecha_requerida: '11-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
            },
            {
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 5,
                fecha_requerida: '11-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: '',
            },
        ],
    },
    {
        id_pedido: 'PA-08',
        fecha_pedido: '02-08-2024',
        hora_pedido: '09:00',
        estado_pedido: 'Revisado',
        empleadoGenerador: {
            nombre: 'Ana Jimenez',
            area: 'Ventas',
        },
        productos: [
            {
                nombre_producto: 'Fierro Corrugado 1/4" x 9m',
                cantidad_requerida: 100,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: 'Almacén Central',
            },
            {
                nombre_producto: 'Alambre Negro Recocido N°16',
                cantidad_requerida: 20,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Rollo 1kg',
                tipo_destino: 'Interno',
                direccion: 'Almacén Central',
            },
        ],
    },
    {
        id_pedido: 'PA-09',
        fecha_pedido: '02-08-2024',
        hora_pedido: '11:30',
        estado_pedido: 'Revisado',
        empleadoGenerador: {
            nombre: 'Carlos Santana',
            area: 'Almacén',
        },
        productos: [
            {
                nombre_producto: 'Grifo Monocomando Cromado Pico Alto',
                cantidad_requerida: 10,
                fecha_requerida: '12-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Externo',
                direccion: 'Obra Miraflores',
            },
            {
                nombre_producto: 'Taladro Inalámbrico 18V',
                cantidad_requerida: 2,
                fecha_requerida: '11-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: 'Taller de Mantenimiento',
            },
        ],
    },
];

export const DEFAULT_PROVIDER_FOR_REGISTRATION: Partial<Provider> = {
    nombre: 'Ferretería El Tornillo Feliz',
    razonSocial: 'El Tornillo Feliz S.A.C.',
    ruc: '20504030201',
    direccion: 'Av. La Molina 123, Lima',
    correo: 'ventas@tornillofeliz.com',
    telefono: '987654321',
};

export const SOLICITUDES_COTIZACION_DATA: SolicitudCotizacion[] = [
    {
        id_solicitud: 'SC-001',
        fecha_emision_solicitud: '30-07-2024',
        estado: 'Generada',
        items: [
            {
                origen_pedido_id: 'PA-02',
                nombre_producto: 'Pintura Látex Blanco',
                cantidad_requerida: 10,
                fecha_requerida: '02-08-2024',
                unidad_medida: 'Galón',
                tipo_destino: 'Externo',
                direccion: 'Av. La Marina 2045, San Miguel',
                estado_item: 'En Cotización',
            }
        ]
    },
    {
        id_solicitud: 'SC-002',
        fecha_emision_solicitud: '31-07-2024',
        estado: 'Enviada',
        items: [
            {
                origen_pedido_id: 'PA-04',
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 15,
                fecha_requerida: '04-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: 'Almacen Principal',
                estado_item: 'En Cotización',
            },
            {
                origen_pedido_id: 'PA-04',
                nombre_producto: 'Taladro Percutor 1/2"',
                cantidad_requerida: 3,
                fecha_requerida: '03-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: 'Almacen Secundario',
                estado_item: 'En Cotización',
            },
        ],
        proveedores_enviados_ids: ['PROV-02', 'PROV-03'],
    },
     {
        id_solicitud: 'SC-003',
        fecha_emision_solicitud: '01-08-2024',
        estado: 'Cotizada',
        items: [
            {
                origen_pedido_id: 'PA-05',
                nombre_producto: 'Tornillos para Madera 1"',
                cantidad_requerida: 50,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Caja x 100',
                tipo_destino: 'Interno',
                direccion: 'Tienda',
                estado_item: 'En Cotización',
            },
            {
                origen_pedido_id: 'PA-05',
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 10,
                fecha_requerida: '10-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Interno',
                direccion: 'Tienda',
                estado_item: 'En Cotización'
            }
        ],
        cotizaciones_recibidas: [
            {
                id_proveedor: 'PROV-02',
                nombre_proveedor: 'Stanley Tools Perú',
                fecha_emision_cotizacion: '02-08-2024',
                fecha_garantia: '02-08-2025',
                plazo_entrega: '5 días',
                monto_total: 620.00,
                items: [
                     {
                        nombre_producto: 'Tornillos para Madera 1"',
                        cantidad_requerida: 50,
                        unidad_medida: 'Caja x 100',
                        monto_total_ofertado: 400.00,
                        modalidad_pago_ofrecida: 'Ambos',
                    },
                    {
                        nombre_producto: 'Martillo de Carpintero',
                        cantidad_requerida: 10,
                        unidad_medida: 'Unidad',
                        monto_total_ofertado: 220.00,
                        modalidad_pago_ofrecida: 'Crédito',
                    }
                ]
            },
            {
                id_proveedor: 'PROV-03',
                nombre_proveedor: 'ACEROS DEL NORTE',
                fecha_emision_cotizacion: '02-08-2024',
                fecha_garantia: '31-12-2024',
                plazo_entrega: '7 días',
                monto_total: 410.00,
                items: [
                     {
                        nombre_producto: 'Tornillos para Madera 1"',
                        cantidad_requerida: 50,
                        unidad_medida: 'Caja x 100',
                        monto_total_ofertado: 410.00,
                        modalidad_pago_ofrecida: 'Contado',
                    }
                ]
            }
        ]
    },
    {
        id_solicitud: 'SC-004',
        fecha_emision_solicitud: '02-08-2024',
        estado: 'Cotizada',
        items: [
            {
                origen_pedido_id: 'PA-06',
                nombre_producto: 'Bolsa de Cemento Sol',
                cantidad_requerida: 300,
                fecha_requerida: '08-08-2024',
                unidad_medida: 'Bolsa 42.5kg',
                tipo_destino: 'Externo',
                direccion: 'Av. Arequipa 5040, Miraflores',
                estado_item: 'En Cotización',
            },
            {
                origen_pedido_id: 'PA-06',
                nombre_producto: 'Martillo de Carpintero',
                cantidad_requerida: 10,
                fecha_requerida: '08-08-2024',
                unidad_medida: 'Unidad',
                tipo_destino: 'Externo',
                direccion: 'Av. Arequipa 5040, Miraflores',
                estado_item: 'En Cotización',
            },
            {
                origen_pedido_id: 'PA-01',
                nombre_producto: 'Tubo PVC 1/2 pulg.',
                cantidad_requerida: 50,
                fecha_requerida: '02-08-2024',
                unidad_medida: 'Tira 3m',
                tipo_destino: 'Interno',
                direccion: 'Tienda',
                estado_item: 'En Cotización',
            }
        ],
        cotizaciones_recibidas: [
            {
                id_proveedor: 'PROV-01',
                nombre_proveedor: 'Aceros Arequipa',
                fecha_emision_cotizacion: '03-08-2024',
                fecha_garantia: '03-08-2025',
                plazo_entrega: '10 días',
                monto_total: 8900.00,
                items: [
                    {
                        nombre_producto: 'Bolsa de Cemento Sol',
                        cantidad_requerida: 300,
                        unidad_medida: 'Bolsa 42.5kg',
                        monto_total_ofertado: 8400.00,
                        modalidad_pago_ofrecida: 'Crédito',
                    },
                    {
                        nombre_producto: 'Tubo PVC 1/2 pulg.',
                        cantidad_requerida: 50,
                        unidad_medida: 'Tira 3m',
                        monto_total_ofertado: 500.00,
                        modalidad_pago_ofrecida: 'Contado',
                    }
                ]
            },
            {
                id_proveedor: 'PROV-02',
                nombre_proveedor: 'Stanley Tools Perú',
                fecha_emision_cotizacion: '03-08-2024',
                fecha_garantia: '03-02-2025',
                plazo_entrega: '3 días',
                monto_total: 220.00,
                items: [
                    {
                        nombre_producto: 'Martillo de Carpintero',
                        cantidad_requerida: 10,
                        unidad_medida: 'Unidad',
                        monto_total_ofertado: 220.00,
                        modalidad_pago_ofrecida: 'Ambos',
                    }
                ]
            },
            {
                id_proveedor: 'PROV-03',
                nombre_proveedor: 'ACEROS DEL NORTE',
                fecha_emision_cotizacion: '04-08-2024',
                fecha_garantia: '01-01-2025',
                plazo_entrega: '8 días',
                monto_total: 725.00,
                items: [
                    {
                        nombre_producto: 'Tubo PVC 1/2 pulg.',
                        cantidad_requerida: 50,
                        unidad_medida: 'Tira 3m',
                        monto_total_ofertado: 475.00,
                        modalidad_pago_ofrecida: 'Contado',
                    },
                    {
                        nombre_producto: 'Martillo de Carpintero',
                        cantidad_requerida: 10,
                        unidad_medida: 'Unidad',
                        monto_total_ofertado: 250.00,
                        modalidad_pago_ofrecida: 'Contado',
                    }
                ]
            }
        ]
    }
];

export const ORDENES_COMPRA_DATA: OrdenCompra[] = [
  {
    id_orden: 'OC-001',
    id_solicitud_origen: 'SC-003',
    id_proveedor: 'PROV-02',
    nombre_proveedor: 'Stanley Tools Perú',
    fecha_emision: '03-08-2024',
    modalidad_pago: 'Crédito',
    monto_total_orden: 620.00,
    items: [
      { nombre_producto: 'Tornillos para Madera 1"', cantidad_adjudicada: 50, unidad_medida: 'Caja x 100', monto_total: 400.00 },
      { nombre_producto: 'Martillo de Carpintero', cantidad_adjudicada: 10, unidad_medida: 'Unidad', monto_total: 220.00 }
    ],
    estado: 'En Proceso',
    monitoreo: {
      estado_monitoreo: 'En Progreso',
      fecha_entrega_estimada: '10-08-2024',
      total_recepciones_programadas: 2,
      recepciones_completadas: 1,
    },
    recepciones: [
      { 
        id_recepcion: 'REC-001-1',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '08-08-2024', 
        hora_recepcion_programada: '10:00', 
        estado_recepcion: 'Conforme',
        items: [
          { nombre_producto: 'Tornillos para Madera 1"', unidad_medida: 'Caja x 100', cantidad_programada: 50, cantidad_recibida: 50, estado_calidad: 'Conforme' },
          { nombre_producto: 'Martillo de Carpintero', unidad_medida: 'Unidad', cantidad_programada: 5, cantidad_recibida: 5, estado_calidad: 'Conforme' },
        ]
      },
      { 
        id_recepcion: 'REC-001-2',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '10-08-2024', 
        hora_recepcion_programada: '14:00', 
        estado_recepcion: 'Pendiente',
        items: [
            { nombre_producto: 'Martillo de Carpintero', unidad_medida: 'Unidad', cantidad_programada: 5 },
        ]
      },
    ]
  },
  {
    id_orden: 'OC-002',
    id_solicitud_origen: 'SC-004',
    id_proveedor: 'PROV-01',
    nombre_proveedor: 'Aceros Arequipa',
    fecha_emision: '05-08-2024',
    modalidad_pago: 'Crédito',
    monto_total_orden: 8400.00,
    items: [
      { nombre_producto: 'Bolsa de Cemento Sol', cantidad_adjudicada: 300, unidad_medida: 'Bolsa 42.5kg', monto_total: 8400.00 }
    ],
    estado: 'Programada',
    monitoreo: {
      estado_monitoreo: 'Pendiente',
      fecha_entrega_estimada: '15-08-2024',
      total_recepciones_programadas: 3,
      recepciones_completadas: 0,
    },
    recepciones: [
      { 
        id_recepcion: 'REC-002-1',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '12-08-2024', 
        hora_recepcion_programada: '09:00', 
        estado_recepcion: 'Pendiente',
        items: [{ nombre_producto: 'Bolsa de Cemento Sol', unidad_medida: 'Bolsa 42.5kg', cantidad_programada: 100 }]
      },
      { 
        id_recepcion: 'REC-002-2',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '14-08-2024', 
        hora_recepcion_programada: '09:00', 
        estado_recepcion: 'Pendiente',
        items: [{ nombre_producto: 'Bolsa de Cemento Sol', unidad_medida: 'Bolsa 42.5kg', cantidad_programada: 100 }]
      },
      { 
        id_recepcion: 'REC-002-3',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '15-08-2024', 
        hora_recepcion_programada: '09:00', 
        estado_recepcion: 'Pendiente',
        items: [{ nombre_producto: 'Bolsa de Cemento Sol', unidad_medida: 'Bolsa 42.5kg', cantidad_programada: 100 }]
      },
    ]
  },
  {
    id_orden: 'OC-003',
    id_solicitud_origen: 'SC-004',
    id_proveedor: 'PROV-03',
    nombre_proveedor: 'ACEROS DEL NORTE',
    fecha_emision: '05-08-2024',
    modalidad_pago: 'Contado',
    monto_total_orden: 475.00,
    items: [
      { nombre_producto: 'Tubo PVC 1/2 pulg.', cantidad_adjudicada: 50, unidad_medida: 'Tira 3m', monto_total: 475.00 }
    ],
    estado: 'Emitida',
  },
  {
    id_orden: 'OC-004',
    id_solicitud_origen: 'SC-004',
    id_proveedor: 'PROV-02',
    nombre_proveedor: 'Stanley Tools Perú',
    fecha_emision: '06-08-2024',
    modalidad_pago: 'Contado',
    monto_total_orden: 1615.00,
    items: [
      { nombre_producto: 'Taladro Percutor 1/2"', cantidad_adjudicada: 5, unidad_medida: 'Unidad', monto_total: 1175.00 },
      { nombre_producto: 'Martillo de Carpintero', cantidad_adjudicada: 20, unidad_medida: 'Unidad', monto_total: 440.00 }
    ],
    estado: 'Emitida',
  },
  {
    id_orden: 'OC-005',
    id_solicitud_origen: 'SC-003',
    id_proveedor: 'PROV-03',
    nombre_proveedor: 'ACEROS DEL NORTE',
    fecha_emision: '07-08-2024',
    modalidad_pago: 'Crédito',
    monto_total_orden: 2415.00,
    items: [
      { nombre_producto: 'Tornillos para Madera 1"', cantidad_adjudicada: 100, unidad_medida: 'Caja x 100', monto_total: 820.00 },
      { nombre_producto: 'Martillo de Carpintero', cantidad_adjudicada: 20, unidad_medida: 'Unidad', monto_total: 420.00 },
      { nombre_producto: 'Taladro Percutor 1/2"', cantidad_adjudicada: 5, unidad_medida: 'Unidad', monto_total: 1175.00 }
    ],
    estado: 'Emitida',
    recepciones: [
      { 
        id_recepcion: 'REC-005-1',
        modalidad_logistica: 'Recojo por Transporte Propio',
        fecha_recepcion_programada: '15-08-2024', 
        hora_recepcion_programada: '11:00', 
        estado_recepcion: 'Pendiente',
        items: [
            { nombre_producto: 'Tornillos para Madera 1"', unidad_medida: 'Caja x 100', cantidad_programada: 40 },
            { nombre_producto: 'Martillo de Carpintero', unidad_medida: 'Unidad', cantidad_programada: 10 },
            { nombre_producto: 'Taladro Percutor 1/2"', unidad_medida: 'Unidad', cantidad_programada: 2 },
        ]
      },
    ]
  },
  {
    id_orden: 'OC-006',
    id_solicitud_origen: 'SC-004',
    id_proveedor: 'PROV-02',
    nombre_proveedor: 'Stanley Tools Perú',
    fecha_emision: '08-08-2024',
    modalidad_pago: 'Contado',
    monto_total_orden: 1075.00,
    items: [
      { nombre_producto: 'Martillo de Carpintero', cantidad_adjudicada: 20, unidad_medida: 'Unidad', monto_total: 440.00 },
      { nombre_producto: 'Tornillos para Madera 1"', cantidad_adjudicada: 50, unidad_medida: 'Caja x 100', monto_total: 400.00 },
      { nombre_producto: 'Taladro Percutor 1/2"', cantidad_adjudicada: 1, unidad_medida: 'Unidad', monto_total: 235.00 }
    ],
    estado: 'Cerrada',
    recepciones: [
      { 
        id_recepcion: 'REC-006-1',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '16-08-2024', 
        hora_recepcion_programada: '09:00', 
        estado_recepcion: 'Conforme',
        hora_inicio_recepcion: '09:05',
        items: [
            { nombre_producto: 'Martillo de Carpintero', unidad_medida: 'Unidad', cantidad_programada: 20, cantidad_recibida: 20, estado_calidad: 'Conforme' },
            { nombre_producto: 'Tornillos para Madera 1"', unidad_medida: 'Caja x 100', cantidad_programada: 50, cantidad_recibida: 50, estado_calidad: 'Conforme' },
            { nombre_producto: 'Taladro Percutor 1/2"', unidad_medida: 'Unidad', cantidad_programada: 1, cantidad_recibida: 1, estado_calidad: 'Conforme' },
        ],
        guias_remision: [{
            serie_correlativo: 'T001-456',
            fecha_emision_guia: '15-08-2024',
            fecha_traslado_guia: '16-08-2024',
            items: [
                { nombre_producto: 'Martillo de Carpintero', unidad_medida: 'Unidad', cantidad_en_guia: 20 },
                { nombre_producto: 'Tornillos para Madera 1"', unidad_medida: 'Caja x 100', cantidad_en_guia: 50 },
                { nombre_producto: 'Taladro Percutor 1/2"', unidad_medida: 'Unidad', cantidad_en_guia: 1 },
            ]
        }]
      },
    ]
  },
  {
    id_orden: 'OC-007',
    id_solicitud_origen: 'SC-004',
    id_proveedor: 'PROV-01',
    nombre_proveedor: 'Aceros Arequipa',
    fecha_emision: '09-08-2024',
    modalidad_pago: 'Crédito',
    monto_total_orden: 3275.00,
    items: [
      { nombre_producto: 'Bolsa de Cemento Sol', cantidad_adjudicada: 100, unidad_medida: 'Bolsa 42.5kg', monto_total: 2800.00 },
      { nombre_producto: 'Tubo PVC 1/2 pulg.', cantidad_adjudicada: 50, unidad_medida: 'Tira 3m', monto_total: 475.00 }
    ],
    estado: 'Emitida',
    recepciones: [
      { 
        id_recepcion: 'REC-007-1',
        modalidad_logistica: 'Entrega en Almacén',
        fecha_recepcion_programada: '18-08-2024', 
        hora_recepcion_programada: '11:00', 
        estado_recepcion: 'En Curso',
        hora_inicio_recepcion: '11:03',
        items: [
            { nombre_producto: 'Bolsa de Cemento Sol', unidad_medida: 'Bolsa 42.5kg', cantidad_programada: 100 },
            { nombre_producto: 'Tubo PVC 1/2 pulg.', unidad_medida: 'Tira 3m', cantidad_programada: 50 },
        ],
        guias_remision: [{
            serie_correlativo: 'T001-589',
            fecha_emision_guia: '17-08-2024',
            fecha_traslado_guia: '18-08-2024',
            items: [
                { nombre_producto: 'Bolsa de Cemento Sol', unidad_medida: 'Bolsa 42.5kg', cantidad_en_guia: 100 },
                { nombre_producto: 'Tubo PVC 1/2 pulg.', unidad_medida: 'Tira 3m', cantidad_en_guia: 50 },
            ]
        }]
      },
    ]
  }
];

export const INCIDENCIAS_DATA: Incidencia[] = [
  {
    id_incidencia: 'INC-001',
    id_orden: 'OC-007',
    nombre_proveedor: 'Aceros Arequipa',
    id_recepcion: 'REC-007-1',
    tipo_incidencia: 'CALIDAD',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Bolsa de Cemento Sol',
    producto_marca: 'Sol',
    descripcion: 'Se encontraron 5 bolsas de cemento rotas y con el contenido expuesto.',
    cantidad_afectada: 5,
    cantidad_programada: 100,
    cantidad_en_guia: 100,
    cantidad_recibida: 100,
  },
  {
    id_incidencia: 'INC-002',
    id_orden: 'OC-006',
    nombre_proveedor: 'Stanley Tools Perú',
    id_recepcion: 'REC-006-1',
    tipo_incidencia: 'CANTIDAD_FALTANTE',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Martillo de Carpintero',
    producto_marca: 'Stanley',
    descripcion: 'La guía de remisión indicaba 20 unidades, pero solo se recibieron 19 en el conteo físico.',
    cantidad_afectada: 1,
    cantidad_programada: 20,
    cantidad_en_guia: 20,
    cantidad_recibida: 19,
  },
  {
    id_incidencia: 'INC-003',
    id_orden: 'OC-001',
    nombre_proveedor: 'Stanley Tools Perú',
    id_recepcion: 'REC-001-1',
    tipo_incidencia: 'CANTIDAD_GUIA',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Tornillos para Madera 1"',
    producto_marca: 'Stanley',
    descripcion: 'Se programaron 50 cajas, pero la guía de remisión solo listaba 48.',
    cantidad_afectada: 2,
    cantidad_programada: 50,
    cantidad_en_guia: 48,
    cantidad_recibida: 48,
  },
  {
    id_incidencia: 'INC-004',
    id_orden: 'OC-007',
    nombre_proveedor: 'Aceros Arequipa',
    id_recepcion: 'REC-007-1',
    tipo_incidencia: 'CALIDAD',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Tubo PVC 1/2 pulg.',
    producto_marca: 'Matusita',
    descripcion: 'Se detectaron 3 tubos de PVC con rajaduras en los extremos.',
    cantidad_afectada: 3,
    cantidad_programada: 50,
    cantidad_en_guia: 50,
    cantidad_recibida: 50,
  },
  {
    id_incidencia: 'INC-005',
    id_orden: 'OC-001',
    nombre_proveedor: 'Stanley Tools Perú',
    id_recepcion: 'REC-001-1',
    tipo_incidencia: 'CANTIDAD_FALTANTE',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Martillo de Carpintero',
    producto_marca: 'Stanley',
    descripcion: 'Se programaron 5 martillos en esta recepción, pero solo llegaron 4.',
    cantidad_afectada: 1,
    cantidad_programada: 5,
    cantidad_en_guia: 5,
    cantidad_recibida: 4,
  },
  {
    id_incidencia: 'INC-006',
    id_orden: 'OC-001',
    nombre_proveedor: 'Stanley Tools Perú',
    id_recepcion: 'REC-001-2',
    tipo_incidencia: 'CALIDAD',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Martillo de Carpintero',
    producto_marca: 'Stanley',
    descripcion: 'El mango de uno de los martillos presenta astillas.',
    cantidad_afectada: 1,
    cantidad_programada: 5,
    cantidad_en_guia: 5,
    cantidad_recibida: 5,
  },
  {
    id_incidencia: 'INC-007',
    id_orden: 'OC-002',
    nombre_proveedor: 'Aceros Arequipa',
    id_recepcion: 'REC-002-1',
    tipo_incidencia: 'CALIDAD',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Bolsa de Cemento Sol',
    producto_marca: 'Sol',
    descripcion: 'Las bolsas de cemento muestran signos de humedad.',
    cantidad_afectada: 10,
    cantidad_programada: 100,
    cantidad_en_guia: 100,
    cantidad_recibida: 100,
  },
  {
    id_incidencia: 'INC-008',
    id_orden: 'OC-002',
    nombre_proveedor: 'Aceros Arequipa',
    id_recepcion: 'REC-002-1',
    tipo_incidencia: 'CANTIDAD_GUIA',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Bolsa de Cemento Sol',
    producto_marca: 'Sol',
    descripcion: 'La guía indica 100 bolsas, pero se programaron 105 para esta recepción.',
    cantidad_afectada: 5,
    cantidad_programada: 105,
    cantidad_en_guia: 100,
    cantidad_recibida: 100,
  },
  {
    id_incidencia: 'INC-009',
    id_orden: 'OC-002',
    nombre_proveedor: 'Aceros Arequipa',
    id_recepcion: 'REC-002-2',
    tipo_incidencia: 'CANTIDAD_FALTANTE',
    estado_incidencia: 'Pendiente',
    producto_nombre: 'Bolsa de Cemento Sol',
    producto_marca: 'Sol',
    descripcion: 'Faltaron 2 bolsas en el pallet entregado.',
    cantidad_afectada: 2,
    cantidad_programada: 100,
    cantidad_en_guia: 100,
    cantidad_recibida: 98,
  },
];


export const ALMACENES: string[] = ['Almacén 1', 'Almacén 2', 'Almacén 3'];

// Data for simulating busy schedules for the new scheduler component
function getNextWorkingDay(date: Date, daysToAdd: number): string {
    let newDate = new Date(date);
    let addedDays = 0;
    while (addedDays < daysToAdd) {
        newDate.setDate(newDate.getDate() + 1);
        const dayOfWeek = newDate.getDay();
        if (dayOfWeek !== 0 && dayOfWeek !== 6) { // 0 = Sunday, 6 = Saturday
            addedDays++;
        }
    }
    return newDate.toISOString().split('T')[0];
}

const today = new Date();
const tomorrow = getNextWorkingDay(today, 1);
const dayAfterTomorrow = getNextWorkingDay(today, 2);

export const HORARIOS_OCUPADOS: HorarioOcupado[] = [
    // Almacén
    { fecha: tomorrow, hora: '09:00', tipo: 'Almacén', recurso_id: 'Almacén 1' },
    { fecha: tomorrow, hora: '10:00', tipo: 'Almacén', recurso_id: 'Almacén 1' },
    { fecha: tomorrow, hora: '10:00', tipo: 'Almacén', recurso_id: 'Almacén 2' },
    { fecha: dayAfterTomorrow, hora: '14:00', tipo: 'Almacén', recurso_id: 'Almacén 3' },
    { fecha: dayAfterTomorrow, hora: '15:00', tipo: 'Almacén', recurso_id: 'Almacén 2' },
    { fecha: dayAfterTomorrow, hora: '15:00', tipo: 'Almacén', recurso_id: 'Almacén 3' },
    // Transporte
    { fecha: tomorrow, hora: '11:00', tipo: 'Transporte' },
    { fecha: dayAfterTomorrow, hora: '08:00', tipo: 'Transporte' },
];