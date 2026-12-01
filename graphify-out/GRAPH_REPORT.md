# Graph Report - BRINDA  (2026-11-30)

## Corpus Check
- 273 files · ~158,385 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2578 nodes · 6645 edges · 146 communities (89 shown, 57 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 318 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Manejo de errores API
- Carrito y producto (frontend)
- Configuración Spring
- Sesión del panel (frontend)
- Utilidades de tests
- Requests y propiedades
- Combos
- PDF e imágenes (2)
- Config legal y pie
- Control de edad y servicios públicos
- Detalle y lista de reclamos
- Controladores y sesión (backend)
- Esquema del Libro (V10)
- Detalle de pedido (backend)
- Formulario público del Libro (2)
- Configuración Angular
- Toolchain Angular
- Controladores y sesión (backend) (2)
- Pedido y WhatsApp (producto)
- PDF e imágenes
- Entidades y DTOs
- Plantillas del panel admin
- Control de edad y servicios públicos · config.ts
- Panel de reclamos (frontend)
- Control de edad y servicios públicos (2)
- Visibilidad de productos
- Correo de reclamos (3)
- Visibilidad de productos (2)
- Sesión del panel (frontend) (2)
- Filtro JWT
- Controladores y sesión (backend) (2)
- Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito
- Contadores y plazos de reclamos
- Registro de reclamos
- PDF de la hoja
- Catálogo y paginación
- Detalle y lista de reclamos (2)
- Movimientos de stock
- Controladores y sesión (backend) (3)
- Correo de reclamos
- Correo de reclamos · UserRepository
- Repositorios JPA
- Components
- Sistema de diseño
- Productos (servicio admin)
- Utilidades de tests (2)
- Lleva N paga M
- Brief de frontend
- ENDPOINTS.md (API v1)
- Controladores y sesión (backend) · District
- PDF e imágenes (2)
- Scripts Playwright
- Pruebas del carrito
- Despliegue y base de datos
- .buildableNow()
- pedido-real.mjs
- Páginas legales
- Repositorios JPA (2)
- Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito (2)
- Estado del proyecto (avances) · Panel /admin
- Controladores y sesión (backend) (2) (2)
- Visibilidad de productos (2)
- ReclamosLista
- Componentes de diseño
- CreateComplaintRequest
- db
- Modelo de datos (ERD)
- Visibilidad de productos (3)
- PROMPT-CLI-V4.md (lote V4: ofertas, comb
- Seguridad (seccion 7)
- Sesión del panel (frontend) · @angular/router
- Identidad visual (tipografia, paleta com
- admin-pedidos.mjs
- admin-productos.mjs
- Scripts Playwright (2)
- Sesión del panel (frontend) · pedidos-lista.ts
- Catálogo y paginación (2)
- Panel de reclamos (frontend) (2)
- ProductosLista
- Catalogo
- Pedido
- Fase 0: ajustes de la revision
- Registro de reclamos (2)
- Controladores y sesión (backend) · District (2)
- .line()
- Controladores y sesión (backend) (4)
- Detalle de pedido (backend) (2)
- DNI obligatorio y cifrado (para boletas)
- Fase 0: ajustes de la revision (2)
- Frontend
- Scripts Playwright · ref_node_fs
- Zonas
- ENDPOINTS.md (API v1) (2)
- .isActive() · .isActive()
- .isActive() · .isActive() (2)
- Flujo del pedido (guardar con codigo cor
- 2026-10-26T01-33-07Z__src-app-pages-publ
- 2026-10-26T01-47-10Z__src-app-pages-publ
- 2026-10-26T01-59-53Z__src-app-pages-publ
- admin.mjs
- ReclamoDetalle
- SiteNav
- Registro de reclamos (3)
- Controladores y sesión (backend) (5)
- Datos de pago del pedido
- Decisiones del frontend Hito 2
- Scripts Playwright · pedido-creado.mjs
- PedidosLista
- Plantillas del panel admin (2)
- Control de edad y servicios públicos · layout-public.ts
- Procedimiento ARCO
- BrindaApplication.java
- .resolve()
- .isActive() · .isActive() (3)
- Flujo del pedido (guardar con codigo cor · Flujo del pedido (guardar c
- Sistema de diseño · Colors
- Carrito y producto (frontend) · ProductDetail
- Catálogo y paginación (3)
- Entidades y DTOs (2)
- Sesión del panel (frontend) (2)
- index.html y metadatos
- Hitos 1-3 del plan de trabajo
- Script ARCO (SQL)
- Verificación de roles en Render
- environment.production.ts
- Scripts Playwright (2)
- Garantia y acuerdos con el cliente
- Rappi (canal posterior, stock compartido
- Plantillas del panel admin (3)
- Plantillas del panel admin (4)
- com.brinda:api

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 83 edges
2. `BusinessRuleException` - 54 edges
3. `Product` - 49 edges
4. `@angular/router` - 45 edges
5. `AuthenticatedUser` - 41 edges
6. `Order` - 37 edges
7. `apiError()` - 35 edges
8. `CatalogAdminService` - 33 edges
9. `ResourceNotFoundException` - 29 edges
10. `ProductRepository` - 27 edges

## Surprising Connections (you probably didn't know these)
- `4. Qué NO se rescata (propio de IntelliMarket)` --references--> `AuthService`  [INFERRED]
  FRONTEND-BRIEF-BRINDA.md → backend/src/main/java/com/brinda/api/auth/service/AuthService.java
- `No aplica / no existe` --references--> `NoopEmailSender`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/shared/mail/NoopEmailSender.java
- `Verificado correcto (sin cambios)` --references--> `ProdSeedGuard`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/config/ProdSeedGuard.java
- `Cambios sin commitear y agrupación sugerida` --references--> `AuthService`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/auth/service/AuthService.java
- `Hallazgos` --references--> `AuthService`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/auth/service/AuthService.java

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Atencion de solicitudes ARCO** — procedimiento_arco_registro_arco, procedimiento_arco_identity_verification, procedimiento_arco_run_arco_ps1, procedimiento_arco_arco_sql, procedimiento_arco_revoke_marketing, procedimiento_arco_anonymize [EXTRACTED 1.00]
- **Ciclo de vida del pedido BRINDA (crear, WhatsApp, pago manual, Finalizada, stock)** — contexto_brinda_flujo_pedido, contexto_brinda_order_code, contexto_brinda_whatsapp_message, contexto_brinda_pago_yape_plin, contexto_brinda_boton_finalizada, contexto_brinda_stock_movements, contexto_brinda_expiration_job [EXTRACTED 1.00]
- **V4 promotion phases (offers, combos, buy X pay Y)** — prompt_cli_v4_fase1, prompt_cli_v4_fase2, prompt_cli_v4_fase3 [EXTRACTED 1.00]
- **Admin paginated list pattern (filters, rows, badges, pager)** — frontend_src_app_admin_pedidos_pedidos_lista_template, frontend_src_app_admin_productos_productos_lista_template, frontend_src_app_admin_reclamos_reclamos_lista_template [INFERRED 0.85]
- **Sistema de identidad visual BRINDA** — contexto_brinda_palette, contexto_brinda_typography, contexto_brinda_hybrid_design, frontend_brief_brinda_visual_identity, frontend_brief_brinda_contrast_table, frontend_brief_brinda_design_guidelines, frontend_brief_brinda_ghost_button [INFERRED 0.85]
- **Sincronizacion de la version de textos legales al lanzar** — avances_legal_documents_version, avances_legal_page, design_paginas_legales, backend_endpoints_post_orders, avances_v11_migration [INFERRED 0.85]
- **Confirmacion de pedido con delivery cobrado** — avances_delivery_cobrado, backend_endpoints_admin_order_confirm, backend_endpoints_admin_order_delivery_fee, backend_endpoints_stock_on_confirm, avances_v11_migration, backend_endpoints_sales_report, design_panel_admin [INFERRED 0.85]
- **Order lifecycle screens: checkout, created, admin list, admin detail** — frontend_src_app_pages_public_pedido_pedido_template, frontend_src_app_pages_public_pedido_pedido_creado_template, frontend_src_app_admin_pedidos_pedidos_lista_template, frontend_src_app_admin_pedidos_pedido_detalle_template [INFERRED 0.85]
- **Customer sends order by WhatsApp, pays, admin confirms** — frontend_src_app_pages_public_pedido_pedido_creado_sendstep, frontend_src_app_pages_public_pedido_pedido_creado_payblock, frontend_src_app_admin_pedidos_pedido_detalle_order_actions, concept_whatsapp_order_flow [INFERRED 0.85]
- **Libro de Reclamaciones: public form to admin response** — frontend_src_app_pages_public_libro_reclamaciones_libro_reclamaciones_template, frontend_src_app_pages_public_libro_reclamaciones_complaint_form_template, frontend_src_app_admin_reclamos_reclamos_lista_template, frontend_src_app_admin_reclamos_reclamo_detalle_template [INFERRED 0.95]

## Communities (146 total, 57 thin omitted)

### Community 0 - "Manejo de errores API"
Cohesion: 0.05
Nodes (29): ErrorResponse, GlobalExceptionHandler, InvalidCredentialsException, SecurityPropertiesTest, GlobalExceptionHandlerTest, Migraciones Flyway V1-V10, 02_grants.sql (callback afterMigrate), Scripts de setup en Render (run-render-roles.ps1, create_admin.sql) (+21 more)

### Community 1 - "Carrito y producto (frontend)"
Cohesion: 0.06
Nodes (21): CartLine, Product, ProductLine, Carrito, CartService, cents(), lineTotals(), MAX_QTY (+13 more)

### Community 2 - "Configuración Spring"
Cohesion: 0.05
Nodes (7): ClockConfig, SchedulingConfig, SecurityConfig, BodySizeLimitFilter, Counting, Limited, BcryptHash

### Community 3 - "Sesión del panel (frontend)"
Cohesion: 0.07
Nodes (29): AdminAuth, apiError(), AdminPassword, Categorias, AdminLogin, Line, Draft, EMPTY (+21 more)

### Community 4 - "Utilidades de tests"
Cohesion: 0.08
Nodes (6): OfferRule, PaymentMethod, PLIN, TRANSFER, YAPE, CryptoProperties

### Community 5 - "Requests y propiedades"
Cohesion: 0.09
Nodes (6): JwtProperties, SecurityProperties, PromoRule, OrderProperties, ImageProperties, ImageUrlSerializer

### Community 6 - "Combos"
Cohesion: 0.10
Nodes (14): ProductRepository, CatalogService, BuildComboRequest, ComboDetailResponse, Line, ComboUpdateRequest, CreateComboRequest, Item (+6 more)

### Community 7 - "PDF e imágenes (2)"
Cohesion: 0.06
Nodes (15): CreatedOrderResponse, Line, Payment, Transfer, CreateOrderRequest, Item, CustomerDocumentType, CE (+7 more)

### Community 8 - "Config legal y pie"
Cohesion: 0.08
Nodes (31): ORDER_STATUS, OrderDetail, OrderStatus, OrderSummary, District, CreatedOrder, CreateOrderRequest, DOCUMENT_LABEL (+23 more)

### Community 9 - "Control de edad y servicios públicos"
Cohesion: 0.07
Nodes (16): HOW_TO_ORDER, MediaPrefs, NetworkInformationLike, ScrollService, NAV_ITEMS, NavItem, CatalogoSoon, HeroVideo (+8 more)

### Community 10 - "Detalle y lista de reclamos"
Cohesion: 0.08
Nodes (22): ComplaintDetailResponse, ComplaintSummaryResponse, DeadlineInfo, Level, ANSWERED, ON_TIME, OVERDUE, SOON (+14 more)

### Community 11 - "Controladores y sesión (backend)"
Cohesion: 0.14
Nodes (13): CatalogController, OfferRequest, PromoRequest, ComboAdminController, ComplaintAdminController, ComplaintController, DeliveryController, InventoryAdminController (+5 more)

### Community 12 - "Esquema del Libro (V10)"
Cohesion: 0.08
Nodes (41): complaint_counters, complaints, idx_complaints_email_retry, idx_complaints_filed, idx_complaints_status_filed, trg_complaints_updated_at, audit_logs, categories (+33 more)

### Community 13 - "Detalle de pedido (backend)"
Cohesion: 0.11
Nodes (8): ConfirmOrderRequest, Item, OrderDetailResponse, TextResponse, OrderAdminService, OrderComboContents, WhatsAppMessageBuilder, WhatsAppMessageBuilderTest

### Community 14 - "Formulario público del Libro (2)"
Cohesion: 0.07
Nodes (19): SHOW_PENDING, ComplaintForm, DATE, DOC, FieldName, LIMITS, MESSAGES, check() (+11 more)

### Community 15 - "Configuración Angular"
Cohesion: 0.05
Nodes (41): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+33 more)

### Community 16 - "Toolchain Angular"
Cohesion: 0.06
Nodes (41): dependencies, @angular/common@^21.2.0, @angular/compiler@^21.2.0, @angular/core@^21.2.0, @angular/forms@^21.2.0, @angular/platform-browser@^21.2.0, @angular/router@^21.2.0, gsap@^3.15.0 (+33 more)

### Community 17 - "Controladores y sesión (backend) (2)"
Cohesion: 0.17
Nodes (5): AuthenticatedUser, CatalogAdminController, VisibilityResponse, ProductRequest, OrderAdminController

### Community 18 - "Pedido y WhatsApp (producto)"
Cohesion: 0.06
Nodes (36): CLAUDE.md (directrices del proyecto), Skill Graphify (relaciones de datos), Skill Ponytail (eficiencia y minimalismo), Skill Superpowers (stack y componentizacion), Skill Taste / Frontend-Designs, Skill UI PRO MAX + Impecable, Critique landing ronda 1 (21/32), P0: sin CTA dominante pedir ahora ni barra fija movil (+28 more)

### Community 19 - "PDF e imágenes"
Cohesion: 0.07
Nodes (4): Role, ROLE_ADMIN, ROLE_CASHIER, ImageUrls

### Community 20 - "Entidades y DTOs"
Cohesion: 0.12
Nodes (4): PublicDistrictResponse, District, OrderItem, Auditable

### Community 21 - "Plantillas del panel admin"
Cohesion: 0.06
Nodes (36): app-delivery-notice component, app-field form field component, app-hero-video component, app-legal-notice (minors) component, app-state-panel component, Hero ghost button (Pedir ahora), Marketing consent (opt-in), Order status lifecycle (PENDING, EXPIRED, CONFIRMED, cancelled) (+28 more)

### Community 22 - "Control de edad y servicios públicos · config.ts"
Cohesion: 0.09
Nodes (19): CONTACT, HERO, IMAGES, LEGAL, PENDING, SITE, buildColumns(), HAS_INFO_SECTION (+11 more)

### Community 23 - "Panel de reclamos (frontend)"
Cohesion: 0.11
Nodes (26): AdminUser, adminGuard(), runGuard(), ComplaintCounts, ComplaintDetail, ComplaintFilters, ComplaintPage, ComplaintStatus (+18 more)

### Community 24 - "Control de edad y servicios públicos (2)"
Cohesion: 0.07
Nodes (18): ORDER, AgeGate, AGE_GATE, ORDER, lock, AnnouncementBar, LayoutPublic, SiteFooter (+10 more)

### Community 25 - "Visibilidad de productos"
Cohesion: 0.12
Nodes (5): Product, ProductType, COMBO, PRODUCT, ProductSpecifications

### Community 26 - "Correo de reclamos (3)"
Cohesion: 0.12
Nodes (9): ComplaintEmailRetryJob, ComplaintEmailTemplates, ComplaintNotifier, ComplaintProperties, Attachment, EmailMessage, EmailSender, ComplaintNotifierTest (+1 more)

### Community 27 - "Visibilidad de productos (2)"
Cohesion: 0.17
Nodes (3): AdminProductResponse, CategoryRequest, CatalogAdminService

### Community 28 - "Sesión del panel (frontend) (2)"
Cohesion: 0.11
Nodes (5): ComboNuevo, amount(), ProductoForm, PRODUCT, wholeNumber()

### Community 29 - "Filtro JWT"
Cohesion: 0.10
Nodes (3): JwtAuthenticationFilter, RateLimitFilter, SlidingWindowLimiter

### Community 30 - "Controladores y sesión (backend) (2)"
Cohesion: 0.13
Nodes (4): AuthController, UserResponse, JwtService, Session

### Community 31 - "Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito"
Cohesion: 0.17
Nodes (3): ComplaintRepository, StockMovementRepository, AuditLogRepository

### Community 32 - "Contadores y plazos de reclamos"
Cohesion: 0.16
Nodes (4): RespondComplaintRequest, BusinessDays, ComplaintDeadlines, ComplaintAdminTest

### Community 33 - "Registro de reclamos"
Cohesion: 0.12
Nodes (4): CreatedComplaintResponse, ComplaintService, Created, DniCipher

### Community 34 - "PDF de la hoja"
Cohesion: 0.16
Nodes (5): PublicProductResponseTest, ComplaintPdfServiceTest, MigrationsSeedGuardTest, SecurityAutoConfigTest, ClientIpTest

### Community 35 - "Catálogo y paginación"
Cohesion: 0.11
Nodes (4): VisibilityRequest, Category, CategoryRepository, SlugUtil

### Community 37 - "Movimientos de stock"
Cohesion: 0.20
Nodes (8): AdjustRequest, MovementResponse, Line, RestockBatchRequest, RestockRequest, InventoryService, StockLine, BusinessRuleException

### Community 38 - "Controladores y sesión (backend) (3)"
Cohesion: 0.11
Nodes (4): CategoryResponse, ComplaintCountsResponse, DeliveryAdminController, PendingCountResponse

### Community 39 - "Correo de reclamos"
Cohesion: 0.11
Nodes (7): EmailInfo, EmailDelivery, EmailStatus, FAILED, PENDING, SENT, ReflectionHelper

### Community 40 - "Correo de reclamos · UserRepository"
Cohesion: 0.16
Nodes (4): ComplaintNumberGenerator, ProdSeedGuard, OrderCodeGenerator, OrderExpirationJob

### Community 41 - "Repositorios JPA"
Cohesion: 0.12
Nodes (10): Order, OrderChannel, STORE, WHATSAPP, OrderStatus, CANCELLED, CONFIRMED, EXPIRED (+2 more)

### Community 42 - "Components"
Cohesion: 0.10
Nodes (20): CartService (brinda.cart.v1), CatalogService, GET /api/v1/catalog (categories, products, images), Promo lleva N paga M (BUY_X_PAY_Y), Oferta activa (discountPrice + endsAt), Barra fija "Pedir ahora", Buttons, Campos de formulario (+12 more)

### Community 43 - "Sistema de diseño"
Cohesion: 0.10
Nodes (17): Boton fantasma del hero, Candle Edge (resplandor de vela), Design System: BRINDA, Do:, Do's and Don'ts, Don't:, Elevation & Depth, Hierarchy (+9 more)

### Community 45 - "Utilidades de tests (2)"
Cohesion: 0.13
Nodes (5): EmailSendException, NoopEmailSender, SendResult, SENT, SKIPPED

### Community 46 - "Lleva N paga M"
Cohesion: 0.25
Nodes (3): BuyXPayYCalculator, Result, BuyXPayYCalculatorTest

### Community 47 - "Brief de frontend"
Cohesion: 0.11
Nodes (19): 10. Animaciones (alcance por pantalla), 11. Landing: secciones (primera pantalla a construir), 12. Material visual (assets), 13. Cómo usar este documento, 1. El producto, 2. Stack y convenciones (tomadas de IntelliMarket), 3. Estructura rescatada de IntelliMarket (solo el esqueleto), 4. Qué NO se rescata (propio de IntelliMarket) (+11 more)

### Community 48 - "ENDPOINTS.md (API v1)"
Cohesion: 0.12
Nodes (16): Panel /admin (Pedidos, Productos, Categorias, Ventas, Zonas, Reclamos), Coleccion Postman / Newman, /api/v1/admin/complaints (lista, detalle auditado, respond, pdf), POST /api/v1/admin/orders/{id}/confirm, POST /api/v1/admin/orders/{id}/delivery-fee, BRINDA API Endpoints v1, Auth endpoints (login, logout, me, change-password), Combos (stock propio, composicion fija) (+8 more)

### Community 49 - "Controladores y sesión (backend) · District"
Cohesion: 0.24
Nodes (5): DistrictRequest, DistrictResponse, ZoneRequest, ZoneResponse, DeliveryAdminService

### Community 50 - "PDF e imágenes (2)"
Cohesion: 0.21
Nodes (3): ImageStore, ImageUploadProperties, ImageStoreTest

### Community 51 - "Scripts Playwright"
Cohesion: 0.18
Nodes (10): AGE_KEY, passAgeGate(), api, cats, out, out, sizes, errors (+2 more)

### Community 52 - "Pruebas del carrito"
Cohesion: 0.15
Nodes (11): newCtx(), out, sizes, checks, newCtx(), sizes, data, json() (+3 more)

### Community 53 - "Despliegue y base de datos"
Cohesion: 0.17
Nodes (16): Favicon, apple-touch-icon y og:image provisionales, core/config.ts (LEGAL, CONTACT, HERO, ORDER, HOW_TO_ORDER), Grafo graphify-out, Hito 3 Trabajo 2: paginas legales, domicilio, ARCO y logo, ImageStore (subida de fotos), Landing Hito 2 (Angular 21), LEGAL_DOCUMENTS_VERSION / LEGAL.documentsUpdatedAt, pages/public/legal-page (/terminos, /privacidad) (+8 more)

### Community 54 - ".buildableNow()"
Cohesion: 0.28
Nodes (3): ComboCalculator, Component, ComboCalculatorTest

### Community 55 - "pedido-real.mjs"
Cohesion: 0.12
Nodes (4): CLIENT, districts, out, sizes

### Community 56 - "Páginas legales"
Cohesion: 0.20
Nodes (10): LegalBlock, LegalDocument, LegalSection, PRIVACY, TERMS, DATE, DOCS, LegalPage (+2 more)

### Community 57 - "Repositorios JPA (2)"
Cohesion: 0.26
Nodes (5): Day, Inventory, SalesReportResponse, TopProduct, SalesReportServiceTest

### Community 58 - "Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito (2)"
Cohesion: 0.14
Nodes (10): MovementType, ADJUSTMENT, CANCEL_RETURN, COMBO_BUILD, COMBO_CONSUME, COMBO_DISASSEMBLE, COMBO_RETURN, RESTOCK (+2 more)

### Community 59 - "Estado del proyecto (avances) · Panel /admin"
Cohesion: 0.25
Nodes (13): documentType + documentNumber (DNI/CE/PASSPORT), Hito 3 Trabajo 1: WhatsApp, transferencia, documento, promociones y delivery cobrado, Consentimiento de promociones (marketing_consent), OrderService (brinda.order.v1, 1 h 30 min), Ventas (SalesReportService), Pago por transferencia (PaymentMethod.TRANSFER, TRANSFER_*), V11 orders_payment_document_consent_final_fee, WhatsAppMessageBuilder (+5 more)

### Community 60 - "Controladores y sesión (backend) (2) (2)"
Cohesion: 0.21
Nodes (3): LoginRequest, User, UserRepository

### Community 61 - "Visibilidad de productos (2)"
Cohesion: 0.20
Nodes (6): PageResponse, ProductVisibility, ALL, HIDDEN, VISIBLE, OrderSummaryResponse

### Community 63 - "Componentes de diseño"
Cohesion: 0.18
Nodes (11): Edad en el checkout (radios mayor/no mayor de 18), Control de edad (age-gate modal), shared/delivery-notice (Delivery desde S/ X), /pedido/:codigo (pedido-creado), GET /api/v1/delivery/districts, Aviso de delivery, Avisos legales, Boton CTA burdeos (+3 more)

### Community 65 - "db"
Cohesion: 0.15
Nodes (12): container_name, environment, image, ports, restart, volumes, POSTGRES_PASSWORD, POSTGRES_USER (+4 more)

### Community 66 - "Modelo de datos (ERD)"
Cohesion: 0.27
Nodes (10): Tabla AUDIT_LOGS, Tabla CATEGORIES, Zonas de delivery con tarifa fija por zona, Tabla DELIVERY_ZONES, Tabla DISTRICTS, Modelo de datos ERD v2, Tabla ORDER_ITEMS, Tabla PRODUCTS (+2 more)

### Community 68 - "PROMPT-CLI-V4.md (lote V4: ofertas, comb"
Cohesion: 0.17
Nodes (9): Docker Compose Postgres 16 (puerto 5433 local), CONTEXTO-BRINDA.md (contexto completo del proyecto), BRINDA licoreria delivery-only (Lima), Lucia (duena de BRINDA), Stack Angular + Spring Boot + PostgreSQL, Angular 21 standalone + signals + lazy routes + Vitest, Animaciones por pantalla (transform/opacity, reduced-motion, GSAP/Lenis), Material visual (video hero, fotos, licencias) (+1 more)

### Community 69 - "Seguridad (seccion 7)"
Cohesion: 0.21
Nodes (9): IP real detras del proxy (ClientIp), Dominio .com (Porkbun/Cloudflare), JWT en cookie HttpOnly SameSite=Strict, Endpoint publico de pedidos, Rate limiting (login y pedidos por IP), Seguridad (seccion 7), CORS estricto por variable de entorno, Sesion de 8 h con token_version (V9) (+1 more)

### Community 70 - "Sesión del panel (frontend) · @angular/router"
Cohesion: 0.24
Nodes (6): App, appConfig, routes, credentialsFor(), credentialsInterceptor, withCredentials()

### Community 71 - "Identidad visual (tipografia, paleta com"
Cohesion: 0.22
Nodes (9): Paleta BRINDA 60/30/10, Raising the Bar (referencia de tienda), The Violet Hour (referencia visual), Tipografias Libre Baskerville / Limelight / Jost, Como pedir en 3 pasos, Tabla de contraste WCAG de la paleta, Boton fantasma Pedir ahora del hero, Landing: secciones (anuncio, nav, hero, presentacion, categorias, combos, como pedir, zonas, pie) (+1 more)

### Community 72 - "admin-pedidos.mjs"
Cohesion: 0.18
Nodes (6): districts, env, KIND, out, simOrders, sizes

### Community 73 - "admin-productos.mjs"
Cohesion: 0.18
Nodes (3): env, out, sizes

### Community 74 - "Scripts Playwright (2)"
Cohesion: 0.18
Nodes (6): districts, far, minFee, near, out, zones

### Community 76 - "Catálogo y paginación (2)"
Cohesion: 0.29
Nodes (3): ChangePasswordRequest, AuthService, ResourceNotFoundException

### Community 81 - "Fase 0: ajustes de la revision"
Cohesion: 0.24
Nodes (8): Formula lleva N paga M, PROMPT-CLI-V4 (lote de cambios V4), Fase 0: ajustes (ocultar productos, filtros, orden, restock lote, seed-dev, details), Fase 1: ofertas con fecha de fin (V5), Fase 2: combos pre-armados (V6), Fase 3: promocion lleva N paga M (V7), Pruebas esperadas (unitarias y manuales), Reglas de trabajo por fases (plan, migraciones nuevas, grants)

### Community 87 - "DNI obligatorio y cifrado (para boletas)"
Cohesion: 0.31
Nodes (8): Modal de control de edad (+18) primera visita, Verificacion de mayoria de edad (+18), DNI_ENCRYPTION_KEY (sin rotacion), Ley 29733 de datos personales (DS 016-2024-JUS), Libro de Reclamaciones virtual, Pendientes antes de produccion (seccion 19), Boletas SUNAT (fuera del sistema), Requisitos legales en pantalla (avisos, +18, DNI, libro)

### Community 88 - "Fase 0: ajustes de la revision (2)"
Cohesion: 0.22
Nodes (6): Promocion lleva N paga M, Orden del catalogo (stock, promo, combos, destacados, nombre), Combos pre-armados con composicion fija, Carrito local (signals + localStorage brinda.cart.v1), Lote V4 decisiones (seccion 18), Ofertas de precio con fecha de fin obligatoria

### Community 89 - "Frontend"
Cohesion: 0.22
Nodes (8): Additional Resources, Angular CLI 21.2.28 + Vitest, Building, Code scaffolding, Development server, Frontend, Running end-to-end tests, Running unit tests

### Community 90 - "Scripts Playwright · ref_node_fs"
Cohesion: 0.22
Nodes (3): sizes, CASES, out

### Community 92 - "ENDPOINTS.md (API v1) (2)"
Cohesion: 0.29
Nodes (8): Formulario publico del Libro de Reclamaciones (Etapa C), ComplaintPdfService (domicilio unificado), NoopEmailSender / EmailSender, V10 complaints (Libro de Reclamaciones), GET /api/v1/complaints/copy/{token} (copia PDF), Correo de reclamos (PENDING/SENT/FAILED, reintentos), POST /api/v1/complaints (Libro de Reclamaciones), Hoja de Reclamacion (formulario)

### Community 95 - "Flujo del pedido (guardar con codigo cor"
Cohesion: 0.29
Nodes (8): Arquitectura backend por modulos (auth, catalog, inventory, order, delivery, shared, config), Tarea programada de vencimiento (20 min), IntelliMarket (proyecto de referencia ZIP), Problemas de seguridad del ZIP (no repetir), Estados de pedido PENDING/CONFIRMED/CANCELLED/EXPIRED, Estructura src/app (core, layouts, models, pages, services, shared), errorInterceptor (401/403/429), ToastService + ToastContainer

### Community 96 - "2026-10-26T01-33-07Z__src-app-pages-publ"
Cohesion: 0.25
Nodes (7): Browser measurements (B): overflow 0 at 360/768/1440; 0 console errors; 2 imgs all with alt attribute; heading outline h1>h2>h3 clean; 44 requests / ~2.6 MB on the dev server (production build ~65 KB JS transferred); targets under 44px: skip link, nav brand, "Ver en el catalogo" (37px), desktop nav links (36px, mouse-driven)., Design Health Score: 21/32 (applicable max; heuristics 7 and 10 n/a for a Persuade landing) → 66%, Acceptable, Design Specificity Verdict, Minor observations, Persona red flags, Priority issues, Questions

### Community 97 - "2026-10-26T01-47-10Z__src-app-pages-publ"
Cohesion: 0.25
Nodes (7): Design Health Score: 21/32 (66%, Acceptable). Heuristics 7 and 10 n/a (Persuade landing). Same total as round 1., Evidence (B, production build), Minor, Persona red flags, Priority issues, Questions, Specificity: authored hero, interchangeable lower page. Detector: [] on all targets (exit 0); headless overlay: "No anti-patterns found" at 1440 and 360 (no user-visible overlay).

### Community 98 - "2026-10-26T01-59-53Z__src-app-pages-publ"
Cohesion: 0.25
Nodes (7): Design Health Score: 23/32 (72%, Good band by percentage). Heuristics 7 and 10 n/a. Reviewer note: A scored heuristic 9 at 3 ("nothing to recover from") and heuristic 5 at 3 (+18 notice present); earlier rounds scored both 2, so about one point of the +2 is scorer drift, the rest comes from real fixes., Evidence (B, production), Minor, Personas, Priority issues, Questions, Specificity: distinct mood (bar at night), generic skeleton; mood 3/5, content 2/5. Detector [] on all targets; overlay "No anti-patterns found" (headless, no user-visible overlay).

### Community 99 - "admin.mjs"
Cohesion: 0.25
Nodes (6): created, env, out, password, PII, sizes

### Community 105 - "Decisiones del frontend Hito 2"
Cohesion: 0.33
Nodes (7): Panel /admin, CatalogService (carga todas las paginas, filtro en navegador), Checkout /pedido y /pedido/:codigo, Decisiones del frontend Hito 2, Subida de fotos desde el panel (POST /admin/images), Mensaje de WhatsApp prearmado, Pantallas publicas y admin de BRINDA

### Community 106 - "Scripts Playwright · pedido-creado.mjs"
Cohesion: 0.29
Nodes (3): out, sizes, TRANSFER

### Community 108 - "Plantillas del panel admin (2)"
Cohesion: 0.33
Nodes (6): Admin ReclamoDetalle template (4 sections, one-time response, PDF), Claim deadline: 15 business days (holidays pending advisor), Admin ReclamosLista template (deadline counts, filters), SiteFooter template (legal links, +18, Libro de Reclamaciones logo, RUC), ComplaintForm template (3-section hoja de reclamacion, PDF copy), LibroReclamaciones page template (provider data, notes)

### Community 110 - "Procedimiento ARCO"
Cohesion: 0.33
Nodes (6): database/setup/arco.sql + run-arco.ps1, Accion anonymize (excluye CONFIRMADOS), Script arco.sql (list, revoke-marketing, anonymize), Conexion externa a Render (solo IP propia, SSL), Accion revoke-marketing, Lanzador run-arco.ps1

### Community 114 - "Flujo del pedido (guardar con codigo cor · Flujo del pedido (guardar c"
Cohesion: 0.33
Nodes (3): Panel admin con polling cada 10-15 s, Boton Finalizada (confirmar venta y descontar stock), Codigo corto de pedido (ej. EQ12)

### Community 115 - "Sistema de diseño · Colors"
Cohesion: 0.33
Nodes (6): Colors, Named Rules, Neutral, Primary, Secondary, Tertiary

### Community 117 - "Catálogo y paginación (3)"
Cohesion: 0.50
Nodes (3): PromoType, BUY_X_PAY_Y, OFFER

## Knowledge Gaps
- **130 isolated node(s):** `com.brinda:api`, `ADJUSTMENT`, `CANCEL_RETURN`, `COMBO_BUILD`, `COMBO_CONSUME` (+125 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 753 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **57 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Design System: BRINDA` connect `Sistema de diseño` to `Components`, `Pedido y WhatsApp (producto)`, `Sistema de diseño · Colors`, `Despliegue y base de datos`, `Componentes de diseño`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `com.brinda:api`, `ADJUSTMENT`, `CANCEL_RETURN` to the rest of the system?**
  _130 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Manejo de errores API` be split into smaller, more focused modules?**
  _Cohesion score 0.0547945205479452 - nodes in this community are weakly interconnected._
- **Why does `AuthService` connect `Catálogo y paginación (2)` to `Manejo de errores API`, `Configuración Spring`, `Requests y propiedades`, `Combos`, `Controladores y sesión (backend)`, `Brief de frontend`, `Controladores y sesión (backend) (2) (2)`, `Controladores y sesión (backend) (2)`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `Carrito y producto (frontend)` be split into smaller, more focused modules?**
  _Cohesion score 0.061381074168797956 - nodes in this community are weakly interconnected._
- **Why does `BRINDA — Brief de frontend (para `/impeccable init` y para el CLI)` connect `Brief de frontend` to `PROMPT-CLI-V4.md (lote V4: ofertas, comb`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Configuración Spring` be split into smaller, more focused modules?**
  _Cohesion score 0.053763440860215055 - nodes in this community are weakly interconnected._