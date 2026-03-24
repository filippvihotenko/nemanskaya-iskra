package models

import "time"

type Product struct {
	ID               int64   `json:"id"`
	Name             string  `json:"name"`
	Category         string  `json:"category"`
	ShortDescription string  `json:"short_description"`
	FullDescription  string  `json:"full_description"`
	Technology       string  `json:"technology"`
	ApplicationArea  string  `json:"application_area"`
	PriceSegment     string  `json:"price_segment"`
	Price            float64 `json:"price"`
	ImageURL         string  `json:"image_url"`
	IsActive         bool    `json:"is_active"`
}

type Rule struct {
	ID           int64  `json:"id"`
	BusinessType string `json:"business_type"`
	Goal         string `json:"goal"`
	BudgetLevel  string `json:"budget_level"`
	ProductID    int64  `json:"product_id"`
	Explanation  string `json:"explanation"`
}

type Request struct {
	ID                   int64     `json:"id"`
	Name                 string    `json:"name"`
	CompanyName          string    `json:"company_name"`
	Phone                string    `json:"phone"`
	Email                string    `json:"email"`
	Comment              string    `json:"comment"`
	ProductID            *int64    `json:"product_id"`
	RecommendedProductID *int64    `json:"recommended_product_id"`
	PaybackMonths        *float64  `json:"payback_months"`
	CreatedAt            time.Time `json:"created_at"`
	Status               string    `json:"status"`
	ProductName          *string   `json:"product_name,omitempty"`
	RecommendedName      *string   `json:"recommended_product_name,omitempty"`
}

type AdminUser struct {
	ID           int64  `json:"id"`
	Login        string `json:"login"`
	PasswordHash string `json:"-"`
}

type QuizRequest struct {
	BusinessType string `json:"business_type"`
	Goal         string `json:"goal"`
	BudgetLevel  string `json:"budget_level"`
}

type RecommendationResponse struct {
	Product     Product `json:"product"`
	Explanation string  `json:"explanation"`
}

type PaybackRequest struct {
	ProductID        int64   `json:"product_id"`
	AverageCheck     float64 `json:"average_check"`
	ClientsPerDay    float64 `json:"clients_per_day"`
	WorkDaysPerMonth float64 `json:"work_days_per_month"`
}

type PaybackResponse struct {
	Product        Product `json:"product"`
	MonthlyRevenue float64 `json:"monthly_revenue"`
	PaybackMonths  float64 `json:"payback_months"`
}

type LoginRequest struct {
	Login    string `json:"login"`
	Password string `json:"password"`
}

type LoginResponse struct {
	Token string `json:"token"`
}

type UpdateStatusRequest struct {
	Status string `json:"status"`
}
