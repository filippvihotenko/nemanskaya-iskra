package config

import "os"

type Config struct {
	AppPort           string
	DatabaseURL       string
	JWTSecret         string
	CORSAllowedOrigin string
}

func Load() Config {
	return Config{
		AppPort:           getEnv("APP_PORT", "8080"),
		DatabaseURL:       getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/neman_db?sslmode=disable"),
		JWTSecret:         getEnv("JWT_SECRET", "supersecretjwtkey"),
		CORSAllowedOrigin: getEnv("CORS_ALLOWED_ORIGIN", "http://localhost:5173"),
	}
}

func getEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}
