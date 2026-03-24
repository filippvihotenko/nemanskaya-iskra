package services

import (
	"errors"
	"strings"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/repositories"
)

type QuizService struct {
	ruleRepo    *repositories.RuleRepository
	productRepo *repositories.ProductRepository
}

func NewQuizService(ruleRepo *repositories.RuleRepository, productRepo *repositories.ProductRepository) *QuizService {
	return &QuizService{ruleRepo: ruleRepo, productRepo: productRepo}
}

func (s *QuizService) Recommend(input models.QuizRequest) (*models.RecommendationResponse, error) {
	if strings.TrimSpace(input.BusinessType) == "" || strings.TrimSpace(input.Goal) == "" || strings.TrimSpace(input.BudgetLevel) == "" {
		return nil, errors.New("all quiz fields are required")
	}

	rule, err := s.ruleRepo.FindRecommendation(input.BusinessType, input.Goal, input.BudgetLevel)
	if err != nil {
		return nil, err
	}
	if rule == nil {
		return nil, errors.New("no recommendation found")
	}

	product, err := s.productRepo.GetByID(rule.ProductID)
	if err != nil {
		return nil, err
	}
	if product == nil || !product.IsActive {
		return nil, errors.New("recommended product is unavailable")
	}

	return &models.RecommendationResponse{
		Product:     *product,
		Explanation: rule.Explanation,
	}, nil
}
