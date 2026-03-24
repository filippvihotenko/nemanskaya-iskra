package main

import (
	"log"
	"net/http"

	"nemanskaya-iskra/backend/internal/config"
	"nemanskaya-iskra/backend/internal/handlers"
	appmiddleware "nemanskaya-iskra/backend/internal/middleware"
	"nemanskaya-iskra/backend/internal/repositories"
	"nemanskaya-iskra/backend/internal/services"
	"nemanskaya-iskra/backend/internal/utils"

	"github.com/go-chi/chi/v5"
	chimiddleware "github.com/go-chi/chi/v5/middleware"
)

func main() {
	cfg := config.Load()

	db, err := config.OpenDB(cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("database connection failed: %v", err)
	}
	defer db.Close()

	if err := config.RunMigrations(db, "migrations"); err != nil {
		log.Fatalf("migration failed: %v", err)
	}

	productRepo := repositories.NewProductRepository(db)
	ruleRepo := repositories.NewRuleRepository(db)
	requestRepo := repositories.NewRequestRepository(db)
	adminRepo := repositories.NewAdminRepository(db)

	productService := services.NewProductService(productRepo)
	quizService := services.NewQuizService(ruleRepo, productRepo)
	requestService := services.NewRequestService(requestRepo)
	paybackService := services.NewPaybackService(productRepo)
	authService := services.NewAuthService(adminRepo, cfg.JWTSecret)

	productHandler := handlers.NewProductHandler(productService)
	quizHandler := handlers.NewQuizHandler(quizService)
	requestHandler := handlers.NewRequestHandler(requestService)
	paybackHandler := handlers.NewPaybackHandler(paybackService)
	authHandler := handlers.NewAuthHandler(authService)

	router := chi.NewRouter()
	router.Use(chimiddleware.RequestID)
	router.Use(chimiddleware.RealIP)
	router.Use(chimiddleware.Logger)
	router.Use(chimiddleware.Recoverer)
	router.Use(appmiddleware.CORS(cfg.CORSAllowedOrigin))
	router.Use(appmiddleware.JSONContentType)

	router.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		utils.WriteJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})

	router.Route("/api", func(r chi.Router) {
		r.Get("/products", productHandler.ListPublic)
		r.Get("/products/{id}", productHandler.GetByIDPublic)
		r.Post("/quiz/recommend", quizHandler.Recommend)
		r.Post("/payback/calculate", paybackHandler.Calculate)
		r.Post("/requests", requestHandler.Create)

		r.Route("/admin", func(admin chi.Router) {
			admin.Post("/login", authHandler.Login)
			admin.Group(func(protected chi.Router) {
				protected.Use(appmiddleware.Auth(cfg.JWTSecret))
				protected.Get("/products", productHandler.ListAdmin)
				protected.Post("/products", productHandler.Create)
				protected.Put("/products/{id}", productHandler.Update)
				protected.Delete("/products/{id}", productHandler.Delete)
				protected.Get("/requests", requestHandler.List)
				protected.Patch("/requests/{id}/status", requestHandler.UpdateStatus)
			})
		})
	})

	addr := ":" + cfg.AppPort
	log.Printf("server listening on %s", addr)
	if err := http.ListenAndServe(addr, router); err != nil {
		log.Fatalf("server failed: %v", err)
	}
}
