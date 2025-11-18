import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import MainMenu from './screens/MainMenu';
import ProvidersList from './screens/ProvidersList';
import ProviderFormStep1 from './screens/ProviderFormStep1';
import ProviderFormStep2 from './screens/ProviderFormStep2';
import ProviderDetails from './screens/ProviderDetails';
import ProductsList from './screens/ProductsList';
import ProductForm from './screens/ProductForm';
import ProductDetails from './screens/ProductDetails';
import PedidosList from './screens/PedidosList';
import PedidoDetails from './screens/PedidoDetails';
import SolicitudesList from './screens/SolicitudesList';
import GroupItemsForQuotation from './screens/GroupItemsForQuotation';
import ConfirmationModal from './components/ConfirmationModal';
import SolicitudDetails from './screens/SolicitudDetails';
import RegisterQuote from './screens/RegisterQuote';
import PostQuoteModal from './components/PostQuoteModal';
import EvaluateQuotes from './screens/EvaluateQuotes';
import OrdersList from './screens/OrdersList';
import OrderDetailMonitoring from './screens/OrderDetailMonitoring';
import ScheduleReceptionsList from './screens/ScheduleReceptionsList';
import ScheduleReceptionForm from './screens/ScheduleReceptionForm';
import RemissionGuideList from './screens/RemissionGuideList';
import RemissionGuideValidation from './screens/RemissionGuideValidation';
import IncidentsList from './screens/IncidentsList';

import { Screen, Provider, OfferedProduct, Product, Pedido, SolicitudCotizacion, ItemPendiente, ConfirmationModalData, CotizacionRecibida, PostQuoteModalData, AdjudicatedItem, OrdenCompra, OrdenCompraItem, CotizacionRecibidaItem, Recepcion, PedidoTransporte, DetalleRecepcionItem, GuiaRemision, Incidencia, Reclamo } from './types';
import { PROVIDERS_DATA, PRODUCTS_DATA, PEDIDOS_DATA, SOLICITUDES_COTIZACION_DATA, ORDENES_COMPRA_DATA, INCIDENCIAS_DATA } from './constants';

const App: React.FC = () => {
  // State
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.MainMenu);
  const [confirmationModal, setConfirmationModal] = useState<ConfirmationModalData>({ isOpen: false, title: '', message: '' });
  const [postQuoteModal, setPostQuoteModal] = useState<PostQuoteModalData>({ isOpen: false, title: '', message: '', onAddAnother: () => {}, onFinish: () => {} });
  
  // Provider State
  const [providers, setProviders] = useState<Provider[]>(PROVIDERS_DATA);
  const [draftProvider, setDraftProvider] = useState<Partial<Provider>>({});
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [providerToEdit, setProviderToEdit] = useState<Provider | null>(null);

  // Product State
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [draftProduct, setDraftProduct] = useState<Partial<Product>>({});

  // Pedido State
  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_DATA);
  const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null);

  // Solicitud de Cotizacion State
  const [solicitudes, setSolicitudes] = useState<SolicitudCotizacion[]>(SOLICITUDES_COTIZACION_DATA);
  const [selectedSolicitud, setSelectedSolicitud] = useState<SolicitudCotizacion | null>(null);

  // Orden de Compra State
  const [ordenesCompra, setOrdenesCompra] = useState<OrdenCompra[]>(ORDENES_COMPRA_DATA);
  const [selectedOrdenCompra, setSelectedOrdenCompra] = useState<OrdenCompra | null>(null);
  const [selectedRecepcionForValidation, setSelectedRecepcionForValidation] = useState<{ recepcion: Recepcion, order: OrdenCompra, serial?: number } | null>(null);
  
  // Pedido de Transporte State
  const [pedidosTransporte, setPedidosTransporte] = useState<PedidoTransporte[]>([]);
  
  // Incidencias y Reclamos State
  const [incidencias, setIncidencias] = useState<Incidencia[]>(INCIDENCIAS_DATA);
  const [reclamos, setReclamos] = useState<Reclamo[]>([]);



  const pendingItemsForQuotation = useMemo((): ItemPendiente[] => {
    return pedidos.reduce((acc: ItemPendiente[], pedido) => {
        if (pedido.estado_pedido === 'Revisado') {
            const pendingProducts = pedido.productos
                .filter(p => p.estado_item !== 'En Cotización')
                .map(p => ({
                    ...p,
                    origen_pedido_id: pedido.id_pedido,
                }));
            acc.push(...pendingProducts);
        }
        return acc;
    }, []);
  }, [pedidos]);

  // Navigation
  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  // Provider Handlers
  const handleStartProviderRegistration = () => {
    setProviderToEdit(null);
    setDraftProvider({});
    setCurrentScreen(Screen.ProviderFormStep1);
  };

  const handleStartProviderEdit = (provider: Provider) => {
    setProviderToEdit(provider);
    setDraftProvider(provider);
    setCurrentScreen(Screen.ProviderFormStep1);
  };

  const handleContinueToStep2 = (data: Partial<Provider>) => {
    setDraftProvider(prev => ({...prev, ...data}));
    setCurrentScreen(Screen.ProviderFormStep2);
  };
  
  const handleSaveProvider = (offeredProducts: OfferedProduct[]) => {
    const providerDataWithProducts = {
        ...draftProvider,
        productos: offeredProducts,
        contacto: draftProvider.telefono,
    } as Provider;
    
    if (providerToEdit) {
        setProviders(prev => prev.map(p => p.id === providerToEdit.id ? { ...providerToEdit, ...providerDataWithProducts } : p));
    } else {
        const finalProviderData = {
            ...providerDataWithProducts,
            id: `PROV-0${providers.length + 1}`,
        };
        setProviders(prev => [...prev, finalProviderData]);
    }
    
    setDraftProvider({});
    setProviderToEdit(null);
    setCurrentScreen(Screen.ProvidersList);
  };

  const handleViewProvider = (provider: Provider) => {
    setSelectedProvider(provider);
    setCurrentScreen(Screen.ProviderDetails);
  };

  const handleCancelProviderForm = () => {
    setDraftProvider({});
    setProviderToEdit(null);
    setCurrentScreen(Screen.ProvidersList);
  };

  const handleBackToStep1 = () => {
    setCurrentScreen(Screen.ProviderFormStep1);
  };

  // Product Handlers
  const handleStartProductRegistration = () => {
    setProductToEdit(null);
    setDraftProduct({});
    setCurrentScreen(Screen.ProductForm);
  };

  const handleStartProductEdit = (product: Product) => {
    setProductToEdit(product);
    setDraftProduct(product);
    setCurrentScreen(Screen.ProductForm);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentScreen(Screen.ProductDetails);
  };

  const handleSaveProduct = (productData: Partial<Product>) => {
    if (productToEdit) {
      setProducts(prev => prev.map(p => p.id_producto === productToEdit.id_producto ? { ...productToEdit, ...productData } : p));
    } else {
      const newProduct: Product = {
        ...productData,
        id_producto: `PROD-0${products.length + 1}`
      } as Product;
      setProducts(prev => [...prev, newProduct]);
    }
    setDraftProduct({});
    setProductToEdit(null);
    setCurrentScreen(Screen.ProductsList);
  };
  
  const handleCancelProductForm = () => {
    setDraftProduct({});
    setProductToEdit(null);
    setCurrentScreen(Screen.ProductsList);
  };

  // Pedido Handlers
  const handleViewPedido = (pedido: Pedido) => {
    setSelectedPedido(pedido);
    setCurrentScreen(Screen.PedidoDetails);
  };

  const handleMarkAsReviewed = (pedidoId: string) => {
    setPedidos(prev => 
      prev.map(p => 
        p.id_pedido === pedidoId ? { ...p, estado_pedido: 'Revisado' } : p
      )
    );
    setCurrentScreen(Screen.PedidosList);
  };

  // Solicitud de Cotización Handlers
  const handleViewSolicitud = (solicitud: SolicitudCotizacion) => {
    setSelectedSolicitud(solicitud);
    setCurrentScreen(Screen.SolicitudDetails);
  };

  const handleGenerateSolicitud = (itemsToQuote: ItemPendiente[]) => {
    const newId = `SC-00${solicitudes.length + 1}`;
    const newSolicitud: SolicitudCotizacion = {
        id_solicitud: newId,
        fecha_emision_solicitud: new Date().toLocaleDateString('es-ES').replace(/\//g, '-'),
        estado: 'Generada',
        items: itemsToQuote,
        cotizaciones_recibidas: [],
    };
    
    setSolicitudes(prev => [...prev, newSolicitud]);
    
    const itemsToUpdate = new Set(itemsToQuote.map(item => `${item.origen_pedido_id}-${item.nombre_producto}`));

    setPedidos(prevPedidos => prevPedidos.map(pedido => {
        const hasItemToUpdate = pedido.productos.some(p => itemsToUpdate.has(`${pedido.id_pedido}-${p.nombre_producto}`));
        if (!hasItemToUpdate) return pedido;

        return {
            ...pedido,
            productos: pedido.productos.map(p => 
                itemsToUpdate.has(`${pedido.id_pedido}-${p.nombre_producto}`) 
                ? { ...p, estado_item: 'En Cotización' } 
                : p
            ),
        };
    }));

    setConfirmationModal({
        isOpen: true,
        title: '¡Éxito!',
        message: (
            <span>
                Se ha generado la Solicitud de Cotización <strong className="font-bold text-sky-700">{newId}</strong> con {itemsToQuote.length} ítems.
            </span>
        ),
        onClose: () => {
            setConfirmationModal({ isOpen: false, title: '', message: '' });
            setCurrentScreen(Screen.SolicitudesList);
        }
    });
  };

  const handleStartQuoteRegistration = (solicitud: SolicitudCotizacion) => {
    setSelectedSolicitud(solicitud);
    setCurrentScreen(Screen.RegisterQuote);
  };

  const handleSaveQuote = (quoteData: CotizacionRecibida) => {
    if (!selectedSolicitud) return;

    const updatedSolicitud = {
      ...selectedSolicitud,
      estado: 'Cotizada' as const,
      cotizaciones_recibidas: [...(selectedSolicitud.cotizaciones_recibidas || []), quoteData],
    };

    setSolicitudes(prev => prev.map(s => 
      s.id_solicitud === selectedSolicitud.id_solicitud
        ? updatedSolicitud
        : s
    ));
    
    setSelectedSolicitud(updatedSolicitud);

    setPostQuoteModal({
        isOpen: true,
        title: '¡Éxito!',
        message: (
            <span>
                Cotización de <strong className="font-bold text-sky-700">{quoteData.nombre_proveedor}</strong> registrada con éxito para la solicitud <strong className="font-bold text-sky-700">{selectedSolicitud.id_solicitud}</strong>.
            </span>
        ),
        onAddAnother: () => {
            setPostQuoteModal(prev => ({ ...prev, isOpen: false }));
        },
        onFinish: () => {
            setPostQuoteModal(prev => ({ ...prev, isOpen: false }));
            setSelectedSolicitud(null);
            setCurrentScreen(Screen.SolicitudesList);
        }
    });
  };

  const handleStartEvaluation = (solicitud: SolicitudCotizacion) => {
    setSelectedSolicitud(solicitud);
    setCurrentScreen(Screen.EvaluateQuotes);
  };

  const handleGenerateOCs = (adjudicatedItems: Map<string, AdjudicatedItem>, solicitudId: string) => {
    const groupedByProviderAndPayment = Array.from(adjudicatedItems.values()).reduce((acc, item) => {
      const key = `${item.providerId}-${item.finalPaymentMethod}`;
      if (!acc[key]) {
        acc[key] = {
          providerId: item.providerId,
          providerName: item.providerName,
          paymentMethod: item.finalPaymentMethod,
          items: [],
        };
      }
      acc[key].items.push(item.itemDetails);
      return acc;
    }, {} as Record<string, { providerId: string, providerName: string, paymentMethod: 'Contado' | 'Crédito', items: CotizacionRecibidaItem[] }>);
    
    const newOCs: OrdenCompra[] = Object.values(groupedByProviderAndPayment).map((group, index) => {
      const total = group.items.reduce((sum, item) => sum + item.monto_total_ofertado, 0);
      const oc: OrdenCompra = {
        id_orden: `OC-00${ordenesCompra.length + index + 1}`,
        id_solicitud_origen: solicitudId,
        id_proveedor: group.providerId,
        nombre_proveedor: group.providerName,
        fecha_emision: new Date().toLocaleDateString('es-ES').replace(/\//g, '-'),
        modalidad_pago: group.paymentMethod,
        monto_total_orden: total,
        items: group.items.map(item => ({
          nombre_producto: item.nombre_producto,
          cantidad_adjudicada: item.cantidad_requerida,
          unidad_medida: item.unidad_medida,
          monto_total: item.monto_total_ofertado,
        })),
        estado: 'Emitida',
      };
      return oc;
    });

    setOrdenesCompra(prev => [...prev, ...newOCs]);

    setSolicitudes(prev => prev.map(s => s.id_solicitud === solicitudId ? { ...s, estado: 'Adjudicada' } : s));

    setConfirmationModal({
        isOpen: true,
        title: '¡Órdenes de Compra Generadas!',
        message: (
            <div>
                <p>Se han generado las siguientes órdenes de compra:</p>
                <ul className="list-disc list-inside mt-2 text-sm">
                    {newOCs.map(oc => (
                        <li key={oc.id_orden}>
                            <strong className="font-bold text-sky-700">{oc.id_orden}</strong> para {oc.nombre_proveedor} ({oc.modalidad_pago})
                        </li>
                    ))}
                </ul>
            </div>
        ),
        onClose: () => {
            setConfirmationModal({ isOpen: false, title: '', message: '' });
            setSelectedSolicitud(null);
            setCurrentScreen(Screen.SolicitudesList);
        }
    });
  };

  const handleViewOrderMonitoring = (order: OrdenCompra) => {
    setSelectedOrdenCompra(order);
    setCurrentScreen(Screen.OrderDetailMonitoring);
  };

  // Recepcion Handlers
  const handleStartReceptionScheduling = (order: OrdenCompra) => {
    setSelectedOrdenCompra(order);
    setCurrentScreen(Screen.ScheduleReceptionForm);
  };

  const handleConfirmReception = (data: {
      logisticsMode: 'Entrega en Almacén' | 'Recojo por Transporte Propio';
      finalDate: string;
      finalTime: string;
      recursoAsignado?: string;
      items: DetalleRecepcionItem[];
  }) => {
      if (!selectedOrdenCompra) return;
      
      const nextRecepcionNum = (selectedOrdenCompra.recepciones?.length || 0) + 1;
      const newRecepcionId = `REC-${selectedOrdenCompra.id_orden.split('-')[1]}-${nextRecepcionNum}`;

      const newRecepcion: Recepcion = {
          id_recepcion: newRecepcionId,
          modalidad_logistica: data.logisticsMode,
          fecha_recepcion_programada: data.finalDate,
          hora_recepcion_programada: data.finalTime,
          recurso_asignado: data.recursoAsignado,
          estado_recepcion: 'Pendiente',
          items: data.items,
      };

      let newTransportePedido: PedidoTransporte | null = null;
      if (data.logisticsMode === 'Recojo por Transporte Propio') {
          newTransportePedido = {
              id_pedido_transporte: `PT-00${pedidosTransporte.length + 1}`,
              id_recepcion_origen: newRecepcionId,
              id_orden_compra: selectedOrdenCompra.id_orden,
              proveedor: selectedOrdenCompra.nombre_proveedor,
              fecha_recojo: data.finalDate,
              hora_recojo: data.finalTime,
              estado: 'Pendiente',
          };
          setPedidosTransporte(prev => [...prev, newTransportePedido!]);
      }
      
      const updatedOrder: OrdenCompra = {
          ...selectedOrdenCompra,
          recepciones: [...(selectedOrdenCompra.recepciones || []), newRecepcion],
          estado: 'Programada'
      };

      setOrdenesCompra(prev => prev.map(oc => oc.id_orden === selectedOrdenCompra.id_orden ? updatedOrder : oc));
      
      let confirmationMessage: React.ReactNode = (
          <div>
              <p>Recepción <strong className="font-bold text-sky-700">{newRecepcionId}</strong> programada con éxito.</p>
              {newTransportePedido && (
                  <p className="mt-2">
                      Se ha generado el <strong className="font-bold text-sky-700">PEDIDO DE TRANSPORTE {newTransportePedido.id_pedido_transporte}</strong> para el recojo.
                  </p>
              )}
          </div>
      );

      setConfirmationModal({
          isOpen: true,
          title: '¡Programación Exitosa!',
          message: confirmationMessage,
          onClose: () => {
              setConfirmationModal({ isOpen: false, title: '', message: '' });
              setCurrentScreen(Screen.ScheduleReceptionsList);
              setSelectedOrdenCompra(null);
          }
      });
  };

  const handleStartRemissionGuideValidation = (order: OrdenCompra, recepcion: Recepcion, serial: number) => {
    setSelectedRecepcionForValidation({ order, recepcion, serial });
    setCurrentScreen(Screen.RemissionGuideValidation);
  };
  
  const handleConfirmRemissionGuide = (data: { orderId: string, recepcionId: string, guias: GuiaRemision[] }) => {
    const startTime = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    setOrdenesCompra(prev => prev.map(order => {
        if (order.id_orden !== data.orderId) return order;
        
        const updatedRecepciones = order.recepciones?.map(recepcion => {
            if (recepcion.id_recepcion !== data.recepcionId) return recepcion;
            return {
                ...recepcion,
                estado_recepcion: 'En Curso' as const,
                guias_remision: data.guias,
                hora_inicio_recepcion: startTime,
            };
        });
        
        return { ...order, recepciones: updatedRecepciones };
    }));

    setConfirmationModal({
        isOpen: true,
        title: 'Recepción Iniciada',
        message: (
            <div>
                <p>{data.guias.length} Guía(s) de Remisión con su detalle de productos han sido registradas.</p>
                <p>La Recepción <strong className="font-bold text-sky-700">{data.recepcionId}</strong> ha cambiado a estado 'En Curso'.</p>
                <p className="mt-2">Hora de Inicio Registrada: <strong className="font-bold">{startTime}</strong></p>
            </div>
        ),
        onClose: () => {
            setConfirmationModal({ isOpen: false, title: '', message: '' });
            setSelectedRecepcionForValidation(null);
            setCurrentScreen(Screen.RemissionGuideList);
        }
    });
  };

  // Incidents and Claims Handlers
  const handleGenerateClaim = (data: {
      selectedIncidentIds: string[];
      observation: string;
      correctiveAction: 'Nota de Crédito' | 'Reemplazo de Producto' | 'Otro';
  }) => {
      const newReclamoId = `REC-G-00${reclamos.length + 1}`;
      const newReclamo: Reclamo = {
          id_reclamo: newReclamoId,
          fecha_reclamo: new Date().toLocaleDateString('es-ES').replace(/\//g, '-'),
          incidencias_ids: data.selectedIncidentIds,
          observacion_reclamo: data.observation,
          accion_correctiva: data.correctiveAction,
          estado_reclamo: 'Enviado',
      };
      setReclamos(prev => [...prev, newReclamo]);

      setIncidencias(prev =>
          prev.map(inc =>
              data.selectedIncidentIds.includes(inc.id_incidencia)
                  ? { ...inc, estado_incidencia: 'En Reclamo' }
                  : inc
          )
      );
      
      setConfirmationModal({
          isOpen: true,
          title: '¡Reclamo Generado!',
          message: `El reclamo ${newReclamoId} ha sido generado y enviado al proveedor con ${data.selectedIncidentIds.length} incidencia(s) asociada(s).`,
          onClose: () => {
              setConfirmationModal({ isOpen: false, title: '', message: '' });
              setCurrentScreen(Screen.IncidentsList);
          },
      });
  };

  const renderScreen = () => {
    switch (currentScreen) {
      // Main
      case Screen.MainMenu:
        return <MainMenu onNavigate={handleNavigate} />;
      
      // Providers
      case Screen.ProvidersList:
        return <ProvidersList onNavigate={handleNavigate} providers={providers} onViewProvider={handleViewProvider} onRegister={handleStartProviderRegistration} onEditProvider={handleStartProviderEdit} />;
      case Screen.ProviderFormStep1:
        return <ProviderFormStep1 initialData={draftProvider} onContinue={handleContinueToStep2} onCancel={handleCancelProviderForm} />;
      case Screen.ProviderFormStep2:
        return <ProviderFormStep2 initialData={draftProvider} onSave={handleSaveProvider} onBack={handleBackToStep1} />;
      case Screen.ProviderDetails:
        return selectedProvider && <ProviderDetails provider={selectedProvider} onBack={() => handleNavigate(Screen.ProvidersList)} />;

      // Products
      case Screen.ProductsList:
        return <ProductsList onNavigate={handleNavigate} products={products} onViewProduct={handleViewProduct} onRegister={handleStartProductRegistration} onEditProduct={handleStartProductEdit} />;
      case Screen.ProductForm:
        return <ProductForm initialData={draftProduct} onSave={handleSaveProduct} onCancel={handleCancelProductForm} />;
      case Screen.ProductDetails:
        return selectedProduct && <ProductDetails product={selectedProduct} onBack={() => handleNavigate(Screen.ProductsList)} onEdit={() => handleStartProductEdit(selectedProduct)} />;
      
      // Pedidos
      case Screen.PedidosList:
        return <PedidosList onNavigate={handleNavigate} pedidos={pedidos} onViewPedido={handleViewPedido} />;
      case Screen.PedidoDetails:
        return selectedPedido && <PedidoDetails pedido={selectedPedido} onBack={() => handleNavigate(Screen.PedidosList)} onMarkAsReviewed={handleMarkAsReviewed} />;

      // Solicitudes de Cotización
      case Screen.SolicitudesList:
        return <SolicitudesList onNavigate={handleNavigate} solicitudes={solicitudes} onViewSolicitud={handleViewSolicitud} onRegisterQuote={handleStartQuoteRegistration} onEvaluateQuotes={handleStartEvaluation} />;
      case Screen.GroupItemsForQuotation:
        return <GroupItemsForQuotation pendingItems={pendingItemsForQuotation} onGenerate={handleGenerateSolicitud} onCancel={() => handleNavigate(Screen.SolicitudesList)} />;
      case Screen.SolicitudDetails:
        return selectedSolicitud && <SolicitudDetails solicitud={selectedSolicitud} onBack={() => handleNavigate(Screen.SolicitudesList)} />;
      case Screen.RegisterQuote:
        return selectedSolicitud && <RegisterQuote solicitud={selectedSolicitud} providers={providers} onSave={handleSaveQuote} onCancel={() => handleNavigate(Screen.SolicitudesList)} />;
      case Screen.EvaluateQuotes:
        return selectedSolicitud && <EvaluateQuotes solicitud={selectedSolicitud} onGenerateOCs={handleGenerateOCs} onCancel={() => handleNavigate(Screen.SolicitudesList)} />;

      // Ordenes de Compra
      case Screen.OrdersList:
        return <OrdersList onNavigate={handleNavigate} orders={ordenesCompra} onViewOrder={handleViewOrderMonitoring} />;
      case Screen.OrderDetailMonitoring:
        return selectedOrdenCompra && <OrderDetailMonitoring order={selectedOrdenCompra} onBack={() => handleNavigate(Screen.OrdersList)} />;
        
      // Programacion de Recepciones
      case Screen.ScheduleReceptionsList:
        return <ScheduleReceptionsList onNavigate={handleNavigate} orders={ordenesCompra} onScheduleReception={handleStartReceptionScheduling} />;
      case Screen.ScheduleReceptionForm:
        return selectedOrdenCompra && <ScheduleReceptionForm order={selectedOrdenCompra} onCancel={() => handleNavigate(Screen.ScheduleReceptionsList)} onConfirm={handleConfirmReception} />;

      // Validacion de Guias de Remision
      case Screen.RemissionGuideList:
        return <RemissionGuideList onNavigate={handleNavigate} orders={ordenesCompra} onValidate={handleStartRemissionGuideValidation} />;
      case Screen.RemissionGuideValidation:
        return selectedRecepcionForValidation && <RemissionGuideValidation order={selectedRecepcionForValidation.order} recepcion={selectedRecepcionForValidation.recepcion} receptionSerial={selectedRecepcionForValidation.serial} onCancel={() => handleNavigate(Screen.RemissionGuideList)} onConfirm={handleConfirmRemissionGuide} />;

      // Incidencias
      case Screen.IncidentsList:
        return <IncidentsList onNavigate={handleNavigate} incidencias={incidencias} onGenerateClaim={handleGenerateClaim} />;

      default:
        return <MainMenu onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout>
      {renderScreen()}
      <ConfirmationModal
        isOpen={confirmationModal.isOpen}
        title={confirmationModal.title}
        message={confirmationModal.message}
        onClose={confirmationModal.onClose}
      />
      <PostQuoteModal
        isOpen={postQuoteModal.isOpen}
        title={postQuoteModal.title}
        message={postQuoteModal.message}
        onAddAnother={postQuoteModal.onAddAnother}
        onFinish={postQuoteModal.onFinish}
      />
    </Layout>
  );
};

export default App;