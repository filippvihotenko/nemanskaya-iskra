package services

import (
	"errors"
	"strings"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/repositories"
)

type ProductService struct {
	repo *repositories.ProductRepository
}

func NewProductService(repo *repositories.ProductRepository) *ProductService {
	return &ProductService{repo: repo}
}

func (s *ProductService) ListPublic() ([]models.Product, error) {
	return s.repo.List(true)
}

func (s *ProductService) ListAdmin() ([]models.Product, error) {
	return s.repo.List(false)
}

func (s *ProductService) GetByID(id int64) (*models.Product, error) {
	return s.repo.GetByID(id)
}

func (s *ProductService) Create(product *models.Product) error {
	if err := validateProduct(product); err != nil {
		return err
	}
	return s.repo.Create(product)
}

func (s *ProductService) Update(id int64, product *models.Product) error {
	if err := validateProduct(product); err != nil {
		return err
	}
	return s.repo.Update(id, product)
}

func (s *ProductService) Delete(id int64) error {
	return s.repo.Delete(id)
}

func validateProduct(product *models.Product) error {
	if strings.TrimSpace(product.Name) == "" {
		return errors.New("product name is required")
	}
	if strings.TrimSpace(product.Category) == "" {
		return errors.New("product category is required")
	}
	if product.Price <= 0 {
		return errors.New("product price must be greater than zero")
	}
	return nil
}
