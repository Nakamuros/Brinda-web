# Graph Report - Brinda-web  (2026-12-10)

## Corpus Check
- 356 files · ~168,293 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 41 file(s) not represented in the graph (top: .css 28, (none) 7, .properties 4)

## Summary
- 2609 nodes · 6804 edges · 168 communities (93 shown, 75 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 384 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `566731fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Controladores y sesión (backend)
- config.ts
- Detalle de pedido (backend)
- Carrito y producto (frontend)
- Catálogo y paginación
- Sesión del panel (frontend)
- age-gate.spec.ts
- Entidades y DTOs
- @angular/core
- Visibilidad de productos
- Esquema del Libro (V10)
- Utilidades de tests
- Configuración Angular
- Pedido y WhatsApp (producto)
- Manejo de errores API
- Plantillas del panel admin
- Control de edad y servicios públicos · config.ts
- Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito
- Combos
- CatalogService
- Visibilidad de productos (2)
- Repositorios JPA
- @angular/router
- Config legal y pie
- Controladores y sesión (backend) (2)
- Controladores y sesión (backend) · District
- Configuración Spring
- RateLimitFilter
- DniCipher
- legal-page.ts
- .isActive() · .isActive()
- PDF e imágenes
- offsetdatetime
- pedido.spec.ts
- Roles y JWT
- ComplaintPdfService
- Components
- PDF e imágenes (2)
- InventoryService
- Productos (servicio admin)
- PDF de la hoja
- org.junit.jupiter.api.Test
- EmailStatus
- Brief de frontend
- ENDPOINTS.md (API v1)
- Movimientos de stock
- Scripts Playwright
- Pruebas del carrito
- Formulario público del Libro
- Despliegue y base de datos
- .buildableNow()
- pedido-real.mjs
- InventoryAdminController.java
- ReclamosLista
- BusinessRuleException
- Counting
- Toolchain Angular
- ReclamosLista
- Formulario público del Libro (2)
- Componentes de diseño
- EmailSender
- db
- Modelo de datos (ERD)
- OrderRepository
- Correo de reclamos (3)
- PROMPT-CLI-V4.md (lote V4: ofertas, comb
- localdate
- Sesión del panel (frontend) · @angular/router
- Correo de reclamos (4)
- Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito (2)
- CreateComplaintRequest
- Identidad visual (tipografia, paleta com
- Dependencias npm
- ProductVisibility
- admin-productos.mjs
- Scripts Playwright (2)
- Sesión del panel (frontend) · pedidos-lista.ts
- Visibilidad de productos (3)
- .resolve()
- ProductosLista
- Catalogo
- Pedido
- Checkout /pedido
- Fase 0: ajustes de la revision
- .line()
- DNI obligatorio y cifrado (para boletas)
- Fase 0: ajustes de la revision (2)
- Toolchain Angular (2)
- Frontend
- Scripts Playwright · ref_node_fs
- Zonas
- Formulario público del Libro (3)
- org.springframework.stereotype.Component
- Correo de reclamos (5)
- Correo de reclamos · UserRepository
- Flujo del pedido (guardar con codigo cor
- 2026-10-26T01-33-07Z__src-app-pages-publ
- 2026-10-26T01-47-10Z__src-app-pages-publ
- 2026-10-26T01-59-53Z__src-app-pages-publ
- admin.mjs
- ReclamoDetalle
- bigdecimal
- MigrationsSeedGuardTest.java
- Decisiones del frontend Hito 2
- database/README.md
- PedidosLista
- Plantillas del panel admin (2)
- Control de edad y servicios públicos · layout-public.ts
- Procedimiento ARCO
- BrindaApplication.java
- Utilidades de tests (2)
- ReclamoDetalle
- DeliveryAdminController.java
- SendResult
- Carrito y producto (frontend) · ProductDetail
- Configuración Spring (2)
- Ventas
- PublicProductResponseTest.java
- Lanzador ARCO (PowerShell)
- CreatedOrderResponse
- Hitos 1-3 del plan de trabajo
- PaymentMethod
- new-admin-hash.ps1
- run-render-postdeploy.ps1
- run-render-roles.ps1
- .upload
- environment.production.ts
- Scripts Playwright
- Garantia y acuerdos con el cliente
- Carrito
- Migración V4
- Migración V5
- Migración V9
- Alta del admin real
- Desactivar zonas provisionales
- Plantilla de URLs de imágenes
- lombok.RequiredArgsConstructor
- Plantillas del panel admin (4)
- com.brinda:api
- arco.sql
- verify_render_roles.sql
- environment.production.ts
- Scripts Playwright (frontend/scripts)
- Garantia y acuerdos con el cliente
- Rappi (canal posterior, stock compartido)
- Admin Ventas template (tiles, por dia, top, inventario)
- HeroVideo template (poster + webm/mp4 fallback)
- com.brinda:api

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 83 edges
2. `Product` - 68 edges
3. `BusinessRuleException` - 54 edges
4. `Complaint` - 53 edges
5. `Order` - 47 edges
6. `@angular/router` - 45 edges
7. `AuthenticatedUser` - 41 edges
8. `CatalogAdminService` - 35 edges
9. `apiError()` - 35 edges
10. `ResourceNotFoundException` - 29 edges

## Surprising Connections (you probably didn't know these)
- `4. Qué NO se rescata (propio de IntelliMarket)` --references--> `AuthService`  [INFERRED]
  FRONTEND-BRIEF-BRINDA.md → backend/src/main/java/com/brinda/api/auth/service/AuthService.java
- `Verificado correcto (sin cambios)` --references--> `ProdSeedGuard`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/config/ProdSeedGuard.java
- `No aplica / no existe` --references--> `NoopEmailSender`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/shared/mail/NoopEmailSender.java
- `Hallazgos` --references--> `SecurityProperties`  [INFERRED]
  SECURITY-REPORT.md → backend/src/main/java/com/brinda/api/auth/security/SecurityProperties.java
- `Cambios sin commitear y agrupación sugerida` --references--> `AuthService`  [INFERRED]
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

## Communities (168 total, 75 thin omitted)

### Community 0 - "Controladores y sesión (backend)"
Cohesion: 0.09
Nodes (6): DocumentType, CE, DNI, ComplaintProperties, CryptoProperties, EmailSendException

### Community 1 - "config.ts"
Cohesion: 0.06
Nodes (23): CONTACT, HOW_TO_ORDER, IMAGES, LEGAL, ORDER, PENDING, SHOW_PENDING, buildColumns() (+15 more)

### Community 2 - "Detalle de pedido (backend)"
Cohesion: 0.06
Nodes (36): ORDER_STATUS, OrderDetail, OrdersAdmin, OrderStatus, OrderSummary, District, CreatedOrder, CreateOrderRequest (+28 more)

### Community 3 - "Carrito y producto (frontend)"
Cohesion: 0.07
Nodes (8): ChangePasswordRequest, AuthService, DeliveryService, AuditService, InvalidCredentialsException, ResourceNotFoundException, SlugUtil, Hallazgos

### Community 4 - "Catálogo y paginación"
Cohesion: 0.05
Nodes (40): dependencies, @angular/common, @angular/compiler, @angular/core, @angular/forms, @angular/platform-browser, @angular/router, gsap (+32 more)

### Community 5 - "Sesión del panel (frontend)"
Cohesion: 0.11
Nodes (26): AdminUser, adminGuard(), runGuard(), ComplaintCounts, ComplaintDetail, ComplaintFilters, ComplaintPage, ComplaintStatus (+18 more)

### Community 6 - "age-gate.spec.ts"
Cohesion: 0.13
Nodes (4): AgeGate, AGE_GATE, AgeGateDialog, lock

### Community 7 - "Entidades y DTOs"
Cohesion: 0.08
Nodes (41): complaint_counters, complaints, idx_complaints_email_retry, idx_complaints_filed, idx_complaints_status_filed, trg_complaints_updated_at, audit_logs, categories (+33 more)

### Community 8 - "@angular/core"
Cohesion: 0.05
Nodes (30): SITE, MediaPrefs, NetworkInformationLike, ScrollService, AnnouncementBar, LayoutPublic, SiteFooter, NAV_ITEMS (+22 more)

### Community 9 - "Visibilidad de productos"
Cohesion: 0.05
Nodes (41): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+33 more)

### Community 10 - "Esquema del Libro (V10)"
Cohesion: 0.06
Nodes (36): CLAUDE.md (directrices del proyecto), Skill Graphify (relaciones de datos), Skill Ponytail (eficiencia y minimalismo), Skill Superpowers (stack y componentizacion), Skill Taste / Frontend-Designs, Skill UI PRO MAX + Impecable, Critique landing ronda 1 (21/32), P0: sin CTA dominante pedir ahora ni barra fija movil (+28 more)

### Community 11 - "Utilidades de tests"
Cohesion: 0.12
Nodes (6): OfferRequest, PromoRequest, VisibilityRequest, BuildComboRequest, CancelOrderRequest, ClientIp

### Community 12 - "Configuración Angular"
Cohesion: 0.06
Nodes (36): app-delivery-notice component, app-field form field component, app-hero-video component, app-legal-notice (minors) component, app-state-panel component, Hero ghost button (Pedir ahora), Marketing consent (opt-in), Order status lifecycle (PENDING, EXPIRED, CONFIRMED, cancelled) (+28 more)

### Community 13 - "Pedido y WhatsApp (producto)"
Cohesion: 0.11
Nodes (5): ComboNuevo, amount(), ProductoForm, PRODUCT, wholeNumber()

### Community 14 - "Manejo de errores API"
Cohesion: 0.15
Nodes (6): ComplaintCountsResponse, RespondComplaintRequest, ComplaintAdminService, PdfFile, ComplaintDeadlines, ComplaintAdminTest

### Community 15 - "Plantillas del panel admin"
Cohesion: 0.14
Nodes (3): ErrorResponse, GlobalExceptionHandler, GlobalExceptionHandlerTest

### Community 16 - "Control de edad y servicios públicos · config.ts"
Cohesion: 0.07
Nodes (19): ComplaintForm, DATE, DOC, FieldName, LIMITS, MESSAGES, check(), CREATED (+11 more)

### Community 17 - "Repositorios JPA · org.springframework.data.jpa.repository.JpaReposito"
Cohesion: 0.19
Nodes (7): AuthenticatedUser, CatalogAdminController, VisibilityResponse, ComboAdminController, ComboUpdateRequest, ComplaintAdminController, OrderAdminController

### Community 18 - "Combos"
Cohesion: 0.19
Nodes (4): AdminProductResponse, CategoryRequest, ProductRequest, CatalogAdminService

### Community 20 - "Visibilidad de productos (2)"
Cohesion: 0.11
Nodes (10): CategoryRepository, CatalogService, ComboDetailResponse, Line, CreateComboRequest, Item, ComboItem, ComboItemRepository (+2 more)

### Community 21 - "Repositorios JPA"
Cohesion: 0.13
Nodes (19): ComplaintDetailResponse, ComplaintSummaryResponse, DeadlineInfo, Level, ANSWERED, ON_TIME, OVERDUE, SOON (+11 more)

### Community 22 - "@angular/router"
Cohesion: 0.07
Nodes (29): AdminAuth, apiError(), AdminPassword, Categorias, AdminLogin, Line, Draft, EMPTY (+21 more)

### Community 23 - "Config legal y pie"
Cohesion: 0.13
Nodes (4): ProductRepository, ComplaintRepository, StockMovementRepository, AuditLogRepository

### Community 24 - "Controladores y sesión (backend) (2)"
Cohesion: 0.10
Nodes (7): Line, PublicProductResponse, Product, ProductType, COMBO, PRODUCT, ProductSpecifications

### Community 26 - "Configuración Spring"
Cohesion: 0.09
Nodes (23): allProducts(), api(), apply, args, ascii(), catByKey, cleanName(), csvCategories (+15 more)

### Community 29 - "legal-page.ts"
Cohesion: 0.20
Nodes (10): LegalBlock, LegalDocument, LegalSection, PRIVACY, TERMS, DATE, DOCS, LegalPage (+2 more)

### Community 30 - ".isActive() · .isActive()"
Cohesion: 0.13
Nodes (9): ConfirmOrderRequest, OrderDetailResponse, TextResponse, Order, OrderChannel, STORE, WHATSAPP, OrderAdminService (+1 more)

### Community 32 - "offsetdatetime"
Cohesion: 0.10
Nodes (4): OfferRule, PromoRule, EmailDelivery, ReflectionHelper

### Community 33 - "pedido.spec.ts"
Cohesion: 0.10
Nodes (13): ORDER, HERO, Hero, HeroVideo, Setup, CREATED, DISTRICTS, fill() (+5 more)

### Community 34 - "Roles y JWT"
Cohesion: 0.17
Nodes (5): ZoneRequest, ZoneResponse, DeliveryZoneRepository, DistrictRepository, DeliveryAdminService

### Community 36 - "Components"
Cohesion: 0.14
Nodes (5): User, Category, DeliveryZone, AuditLog, Auditable

### Community 37 - "PDF e imágenes (2)"
Cohesion: 0.14
Nodes (5): Role, ROLE_ADMIN, ROLE_CASHIER, JwtService, Session

### Community 38 - "InventoryService"
Cohesion: 0.13
Nodes (12): MovementType, ADJUSTMENT, CANCEL_RETURN, COMBO_BUILD, COMBO_CONSUME, COMBO_DISASSEMBLE, COMBO_RETURN, RESTOCK (+4 more)

### Community 39 - "Productos (servicio admin)"
Cohesion: 0.21
Nodes (3): ImageStore, ImageUploadProperties, ImageStoreTest

### Community 40 - "PDF de la hoja"
Cohesion: 0.10
Nodes (20): CartService (brinda.cart.v1), CatalogService, GET /api/v1/catalog (categories, products, images), Promo lleva N paga M (BUY_X_PAY_Y), Oferta activa (discountPrice + endsAt), Barra fija "Pedir ahora", Buttons, Campos de formulario (+12 more)

### Community 41 - "org.junit.jupiter.api.Test"
Cohesion: 0.20
Nodes (3): OfferRuleTest, PromoRuleTest, SecurityAutoConfigTest

### Community 42 - "EmailStatus"
Cohesion: 0.40
Nodes (4): EmailStatus, FAILED, PENDING, SENT

### Community 43 - "Brief de frontend"
Cohesion: 0.15
Nodes (7): CreateOrderRequest, Item, CustomerDocumentType, CE, DNI, PASSPORT, CreateOrderRequestDocumentTest

### Community 44 - "ENDPOINTS.md (API v1)"
Cohesion: 0.10
Nodes (17): Boton fantasma del hero, Candle Edge (resplandor de vela), Design System: BRINDA, Do:, Do's and Don'ts, Don't:, Elevation & Depth, Hierarchy (+9 more)

### Community 46 - "Scripts Playwright"
Cohesion: 0.25
Nodes (3): BuyXPayYCalculator, Result, BuyXPayYCalculatorTest

### Community 47 - "Pruebas del carrito"
Cohesion: 0.18
Nodes (3): HasDocument, Validator, ValidDocument

### Community 48 - "Formulario público del Libro"
Cohesion: 0.19
Nodes (8): ascii_key(), content_box(), main(), match_key(), on_white(), process(), _self_check(), slug()

### Community 49 - "Despliegue y base de datos"
Cohesion: 0.18
Nodes (10): DNI/CE cifrado AES-256-GCM, JWT HS512 en cookie HttpOnly SameSite=Strict + token_version, Ley 29733 / derechos ARCO (pendiente asesora), S-01 Rate limit evadible por X-Forwarded-For (TRUSTED_PROXY_HOPS), S-02 Caducidad 30 dias del enlace de copia, S-03 BodySizeLimitFilter (64 KB), S-04 Spring Boot 3.5.16 (migrar a 4.x), S-11 _headers de Cloudflare Pages (+2 more)

### Community 50 - ".buildableNow()"
Cohesion: 0.11
Nodes (19): 10. Animaciones (alcance por pantalla), 11. Landing: secciones (primera pantalla a construir), 12. Material visual (assets), 13. Cómo usar este documento, 1. El producto, 2. Stack y convenciones (tomadas de IntelliMarket), 3. Estructura rescatada de IntelliMarket (solo el esqueleto), 4. Qué NO se rescata (propio de IntelliMarket) (+11 more)

### Community 51 - "pedido-real.mjs"
Cohesion: 0.12
Nodes (16): Panel /admin (Pedidos, Productos, Categorias, Ventas, Zonas, Reclamos), Coleccion Postman / Newman, /api/v1/admin/complaints (lista, detalle auditado, respond, pdf), POST /api/v1/admin/orders/{id}/confirm, POST /api/v1/admin/orders/{id}/delivery-fee, BRINDA API Endpoints v1, Auth endpoints (login, logout, me, change-password), Combos (stock propio, composicion fija) (+8 more)

### Community 53 - "InventoryAdminController.java"
Cohesion: 0.29
Nodes (7): PageResponse, InventoryAdminController, AdjustRequest, MovementResponse, Line, RestockBatchRequest, RestockRequest

### Community 55 - "BusinessRuleException"
Cohesion: 0.21
Nodes (3): OrderCodeGenerator, OrderService, BusinessRuleException

### Community 56 - "Counting"
Cohesion: 0.15
Nodes (7): Item, OrderItem, PromoType, BUY_X_PAY_Y, OFFER, OrderLineText, OrderLineTextTest

### Community 57 - "Toolchain Angular"
Cohesion: 0.15
Nodes (11): newCtx(), out, sizes, checks, newCtx(), sizes, data, json() (+3 more)

### Community 58 - "ReclamosLista"
Cohesion: 0.12
Nodes (4): CLIENT, districts, out, sizes

### Community 59 - "Formulario público del Libro (2)"
Cohesion: 0.17
Nodes (16): Favicon, apple-touch-icon y og:image provisionales, core/config.ts (LEGAL, CONTACT, HERO, ORDER, HOW_TO_ORDER), Grafo graphify-out, Hito 3 Trabajo 2: paginas legales, domicilio, ARCO y logo, ImageStore (subida de fotos), Landing Hito 2 (Angular 21), LEGAL_DOCUMENTS_VERSION / LEGAL.documentsUpdatedAt, pages/public/legal-page (/terminos, /privacidad) (+8 more)

### Community 60 - "Componentes de diseño"
Cohesion: 0.28
Nodes (3): ComboCalculator, Component, ComboCalculatorTest

### Community 64 - "OrderRepository"
Cohesion: 0.12
Nodes (13): OrderSummaryResponse, Day, Inventory, SalesReportResponse, TopProduct, OrderStatus, CANCELLED, CONFIRMED (+5 more)

### Community 65 - "Correo de reclamos (3)"
Cohesion: 0.25
Nodes (13): documentType + documentNumber (DNI/CE/PASSPORT), Hito 3 Trabajo 1: WhatsApp, transferencia, documento, promociones y delivery cobrado, Consentimiento de promociones (marketing_consent), OrderService (brinda.order.v1, 1 h 30 min), Ventas (SalesReportService), Pago por transferencia (PaymentMethod.TRANSFER, TRANSFER_*), V11 orders_payment_document_consent_final_fee, WhatsAppMessageBuilder (+5 more)

### Community 66 - "PROMPT-CLI-V4.md (lote V4: ofertas, comb"
Cohesion: 0.19
Nodes (4): CreatedComplaintResponse, ComplaintService, Created, ComplaintServiceTest

### Community 69 - "Correo de reclamos (4)"
Cohesion: 0.18
Nodes (11): Edad en el checkout (radios mayor/no mayor de 18), Control de edad (age-gate modal), shared/delivery-notice (Delivery desde S/ X), /pedido/:codigo (pedido-creado), GET /api/v1/delivery/districts, Aviso de delivery, Avisos legales, Boton CTA burdeos (+3 more)

### Community 71 - "CreateComplaintRequest"
Cohesion: 0.15
Nodes (12): container_name, environment, image, ports, restart, volumes, POSTGRES_PASSWORD, POSTGRES_USER (+4 more)

### Community 72 - "Identidad visual (tipografia, paleta com"
Cohesion: 0.27
Nodes (10): Tabla AUDIT_LOGS, Tabla CATEGORIES, Zonas de delivery con tarifa fija por zona, Tabla DELIVERY_ZONES, Tabla DISTRICTS, Modelo de datos ERD v2, Tabla ORDER_ITEMS, Tabla PRODUCTS (+2 more)

### Community 73 - "Dependencias npm"
Cohesion: 0.16
Nodes (11): AGE_KEY, passAgeGate(), sizes, api, cats, out, out, sizes (+3 more)

### Community 74 - "ProductVisibility"
Cohesion: 0.33
Nodes (4): ProductVisibility, ALL, HIDDEN, VISIBLE

### Community 75 - "admin-productos.mjs"
Cohesion: 0.37
Nodes (3): ComplaintNotifier, ComplaintNotifierTest, Recording

### Community 76 - "Scripts Playwright (2)"
Cohesion: 0.17
Nodes (9): Docker Compose Postgres 16 (puerto 5433 local), CONTEXTO-BRINDA.md (contexto completo del proyecto), BRINDA licoreria delivery-only (Lima), Lucia (duena de BRINDA), Stack Angular + Spring Boot + PostgreSQL, Angular 21 standalone + signals + lazy routes + Vitest, Animaciones por pantalla (transform/opacity, reduced-motion, GSAP/Lenis), Material visual (video hero, fotos, licencias) (+1 more)

### Community 77 - "Sesión del panel (frontend) · pedidos-lista.ts"
Cohesion: 0.21
Nodes (9): IP real detras del proxy (ClientIp), Dominio .com (Porkbun/Cloudflare), JWT en cookie HttpOnly SameSite=Strict, Endpoint publico de pedidos, Rate limiting (login y pedidos por IP), Seguridad (seccion 7), CORS estricto por variable de entorno, Sesion de 8 h con token_version (V9) (+1 more)

### Community 78 - "Visibilidad de productos (3)"
Cohesion: 0.22
Nodes (7): App, appConfig, routes, credentialsFor(), credentialsInterceptor, withCredentials(), @angular/platform-browser

### Community 80 - "ProductosLista"
Cohesion: 0.35
Nodes (3): ComplaintEmailTemplates, Attachment, EmailMessage

### Community 82 - "Pedido"
Cohesion: 0.22
Nodes (9): Paleta BRINDA 60/30/10, Raising the Bar (referencia de tienda), The Violet Hour (referencia visual), Tipografias Libre Baskerville / Limelight / Jost, Como pedir en 3 pasos, Tabla de contraste WCAG de la paleta, Boton fantasma Pedir ahora del hero, Landing: secciones (anuncio, nav, hero, presentacion, categorias, combos, como pedir, zonas, pie) (+1 more)

### Community 83 - "Checkout /pedido"
Cohesion: 0.18
Nodes (6): districts, env, KIND, out, simOrders, sizes

### Community 84 - "Fase 0: ajustes de la revision"
Cohesion: 0.18
Nodes (3): env, out, sizes

### Community 85 - ".line()"
Cohesion: 0.18
Nodes (6): districts, far, minFee, near, out, zones

### Community 92 - "Formulario público del Libro (3)"
Cohesion: 0.24
Nodes (8): Formula lleva N paga M, PROMPT-CLI-V4 (lote de cambios V4), Fase 0: ajustes (ocultar productos, filtros, orden, restock lote, seed-dev, details), Fase 1: ofertas con fecha de fin (V5), Fase 2: combos pre-armados (V6), Fase 3: promocion lleva N paga M (V7), Pruebas esperadas (unitarias y manuales), Reglas de trabajo por fases (plan, migraciones nuevas, grants)

### Community 93 - "org.springframework.stereotype.Component"
Cohesion: 0.27
Nodes (3): ComplaintNumberGenerator, OrderExpirationJob, NoopEmailSender

### Community 97 - "2026-10-26T01-33-07Z__src-app-pages-publ"
Cohesion: 0.31
Nodes (8): Modal de control de edad (+18) primera visita, Verificacion de mayoria de edad (+18), DNI_ENCRYPTION_KEY (sin rotacion), Ley 29733 de datos personales (DS 016-2024-JUS), Libro de Reclamaciones virtual, Pendientes antes de produccion (seccion 19), Boletas SUNAT (fuera del sistema), Requisitos legales en pantalla (avisos, +18, DNI, libro)

### Community 98 - "2026-10-26T01-47-10Z__src-app-pages-publ"
Cohesion: 0.22
Nodes (6): Promocion lleva N paga M, Orden del catalogo (stock, promo, combos, destacados, nombre), Combos pre-armados con composicion fija, Carrito local (signals + localStorage brinda.cart.v1), Lote V4 decisiones (seccion 18), Ofertas de precio con fecha de fin obligatoria

### Community 99 - "2026-10-26T01-59-53Z__src-app-pages-publ"
Cohesion: 0.22
Nodes (8): Additional Resources, Angular CLI 21.2.28 + Vitest, Building, Code scaffolding, Development server, Frontend, Running end-to-end tests, Running unit tests

### Community 101 - "ReclamoDetalle"
Cohesion: 0.29
Nodes (8): Formulario publico del Libro de Reclamaciones (Etapa C), ComplaintPdfService (domicilio unificado), NoopEmailSender / EmailSender, V10 complaints (Libro de Reclamaciones), GET /api/v1/complaints/copy/{token} (copia PDF), Correo de reclamos (PENDING/SENT/FAILED, reintentos), POST /api/v1/complaints (Libro de Reclamaciones), Hoja de Reclamacion (formulario)

### Community 105 - "database/README.md"
Cohesion: 0.29
Nodes (6): Migraciones Flyway V1-V10, 02_grants.sql (callback afterMigrate), Scripts de setup en Render (run-render-roles.ps1, create_admin.sql), Roles brinda_owner / brinda_app (sin DELETE), Coleccion Postman BRINDA (carpetas 11b, 12b, 13), S-12 Flyway con credenciales brinda_owner en la app

### Community 106 - "PedidosLista"
Cohesion: 0.29
Nodes (8): Arquitectura backend por modulos (auth, catalog, inventory, order, delivery, shared, config), Tarea programada de vencimiento (20 min), IntelliMarket (proyecto de referencia ZIP), Problemas de seguridad del ZIP (no repetir), Estados de pedido PENDING/CONFIRMED/CANCELLED/EXPIRED, Estructura src/app (core, layouts, models, pages, services, shared), errorInterceptor (401/403/429), ToastService + ToastContainer

### Community 107 - "Plantillas del panel admin (2)"
Cohesion: 0.25
Nodes (7): Browser measurements (B): overflow 0 at 360/768/1440; 0 console errors; 2 imgs all with alt attribute; heading outline h1>h2>h3 clean; 44 requests / ~2.6 MB on the dev server (production build ~65 KB JS transferred); targets under 44px: skip link, nav brand, "Ver en el catalogo" (37px), desktop nav links (36px, mouse-driven)., Design Health Score: 21/32 (applicable max; heuristics 7 and 10 n/a for a Persuade landing) → 66%, Acceptable, Design Specificity Verdict, Minor observations, Persona red flags, Priority issues, Questions

### Community 108 - "Control de edad y servicios públicos · layout-public.ts"
Cohesion: 0.25
Nodes (7): Design Health Score: 21/32 (66%, Acceptable). Heuristics 7 and 10 n/a (Persuade landing). Same total as round 1., Evidence (B, production build), Minor, Persona red flags, Priority issues, Questions, Specificity: authored hero, interchangeable lower page. Detector: [] on all targets (exit 0); headless overlay: "No anti-patterns found" at 1440 and 360 (no user-visible overlay).

### Community 109 - "Procedimiento ARCO"
Cohesion: 0.25
Nodes (7): Design Health Score: 23/32 (72%, Good band by percentage). Heuristics 7 and 10 n/a. Reviewer note: A scored heuristic 9 at 3 ("nothing to recover from") and heuristic 5 at 3 (+18 notice present); earlier rounds scored both 2, so about one point of the +2 is scorer drift, the rest comes from real fixes., Evidence (B, production), Minor, Personas, Priority issues, Questions, Specificity: distinct mood (bar at night), generic skeleton; mood 3/5, content 2/5. Detector [] on all targets; overlay "No anti-patterns found" (headless, no user-visible overlay).

### Community 113 - "DeliveryAdminController.java"
Cohesion: 0.36
Nodes (3): DeliveryAdminController, DistrictRequest, DistrictResponse

### Community 114 - "SendResult"
Cohesion: 0.18
Nodes (3): SendResult, SENT, SKIPPED

### Community 117 - "Configuración Spring (2)"
Cohesion: 0.33
Nodes (7): Panel /admin, CatalogService (carga todas las paginas, filtro en navegador), Checkout /pedido y /pedido/:codigo, Decisiones del frontend Hito 2, Subida de fotos desde el panel (POST /admin/images), Mensaje de WhatsApp prearmado, Pantallas publicas y admin de BRINDA

### Community 118 - "Ventas"
Cohesion: 0.29
Nodes (5): created, env, out, PII, sizes

### Community 119 - "PublicProductResponseTest.java"
Cohesion: 0.29
Nodes (3): out, sizes, TRANSFER

### Community 121 - "CreatedOrderResponse"
Cohesion: 0.48
Nodes (4): CreatedOrderResponse, Line, Payment, Transfer

### Community 122 - "Hitos 1-3 del plan de trabajo"
Cohesion: 0.33
Nodes (6): Admin ReclamoDetalle template (4 sections, one-time response, PDF), Claim deadline: 15 business days (holidays pending advisor), Admin ReclamosLista template (deadline counts, filters), SiteFooter template (legal links, +18, Libro de Reclamaciones logo, RUC), ComplaintForm template (3-section hoja de reclamacion, PDF copy), LibroReclamaciones page template (provider data, notes)

### Community 123 - "PaymentMethod"
Cohesion: 0.29
Nodes (4): PaymentMethod, PLIN, TRANSFER, YAPE

### Community 124 - "new-admin-hash.ps1"
Cohesion: 0.29
Nodes (7): Acciones manuales (tuyas), Cambios sin commitear y agrupación sugerida, Decisiones pendientes, No aplica / no existe, Pendientes para la asesora legal (Ley 29733), SECURITY-REPORT · BRINDA (2026-11-02), Verificado correcto (sin cambios)

### Community 125 - "run-render-postdeploy.ps1"
Cohesion: 0.33
Nodes (6): database/setup/arco.sql + run-arco.ps1, Accion anonymize (excluye CONFIRMADOS), Script arco.sql (list, revoke-marketing, anonymize), Conexion externa a Render (solo IP propia, SSL), Accion revoke-marketing, Lanzador run-arco.ps1

### Community 129 - "Scripts Playwright"
Cohesion: 0.33
Nodes (3): Panel admin con polling cada 10-15 s, Boton Finalizada (confirmar venta y descontar stock), Codigo corto de pedido (ej. EQ12)

### Community 130 - "Garantia y acuerdos con el cliente"
Cohesion: 0.33
Nodes (6): Colors, Named Rules, Neutral, Primary, Secondary, Tertiary

### Community 142 - "lombok.RequiredArgsConstructor"
Cohesion: 0.21
Nodes (6): CatalogController, CategoryResponse, ComplaintController, DeliveryController, OrderController, SalesReportController

## Knowledge Gaps
- **138 isolated node(s):** `com.brinda:api`, `ROLE_ADMIN`, `ROLE_CASHIER`, `ALL`, `VISIBLE` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 803 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **75 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AuthService` connect `Carrito y producto (frontend)` to `Decisiones del frontend Hito 2`, `Utilidades de tests`, `lombok.RequiredArgsConstructor`, `Utilidades de tests (2)`, `.buildableNow()`, `new-admin-hash.ps1`, `Modelo de datos (ERD)`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `com.brinda:api`, `ROLE_ADMIN`, `ROLE_CASHIER` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Controladores y sesión (backend)` be split into smaller, more focused modules?**
  _Cohesion score 0.08925979680696662 - nodes in this community are weakly interconnected._
- **Why does `BRINDA — Brief de frontend (para `/impeccable init` y para el CLI)` connect `.buildableNow()` to `Scripts Playwright (2)`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06458635703918723 - nodes in this community are weakly interconnected._
- **Why does `4. Qué NO se rescata (propio de IntelliMarket)` connect `.buildableNow()` to `Carrito y producto (frontend)`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Detalle de pedido (backend)` be split into smaller, more focused modules?**
  _Cohesion score 0.061018437225636525 - nodes in this community are weakly interconnected._