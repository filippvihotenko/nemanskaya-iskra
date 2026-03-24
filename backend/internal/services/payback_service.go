package services

import (
	"errors"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/repositories"
)

type PaybackService struct {
	productRepo *repositories.ProductRepository
}

func NewPaybackService(productRepo *repositories.ProductRepository) *PaybackService {
	return &PaybackService{productRepo: productRepo}
}

func (s *PaybackService) Calculate(input models.PaybackRequest) (*models.PaybackResponse, error) {
	product, err := s.productRepo.GetByID(input.ProductID)
	if err != nil {
		return nil, err
	}
	if product == nil {
		return nil, errors.New("product not found")
	}

	monthlyRevenue := input.AverageCheck * input.ClientsPerDay * input.WorkDaysPerMonth
	if monthlyRevenue <= 0 {
		return nil, errors.New("monthly revenue must be greater than zero")
	}

	return &models.PaybackResponse{
		Product:        *product,
		MonthlyRevenue: monthlyRevenue,
		PaybackMonths:  product.Price / monthlyRevenue,
	}, nil
}
