package services

import (
	"errors"
	"strings"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/repositories"
)

type RequestService struct {
	repo *repositories.RequestRepository
}

func NewRequestService(repo *repositories.RequestRepository) *RequestService {
	return &RequestService{repo: repo}
}

func (s *RequestService) Create(request *models.Request) error {
	if strings.TrimSpace(request.Name) == "" || strings.TrimSpace(request.Phone) == "" || strings.TrimSpace(request.Email) == "" {
		return errors.New("name, phone and email are required")
	}
	if strings.TrimSpace(request.CompanyName) == "" {
		request.CompanyName = "Не указана"
	}
	request.Status = "new"
	return s.repo.Create(request)
}

func (s *RequestService) List() ([]models.Request, error) {
	return s.repo.List()
}

func (s *RequestService) UpdateStatus(id int64, status string) error {
	switch status {
	case "new", "in_progress", "processed", "closed":
		return s.repo.UpdateStatus(id, status)
	default:
		return errors.New("invalid request status")
	}
}
