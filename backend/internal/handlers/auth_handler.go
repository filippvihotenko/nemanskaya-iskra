package handlers

import (
	"net/http"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/services"
	"nemanskaya-iskra/backend/internal/utils"
)

type AuthHandler struct {
	service *services.AuthService
}

func NewAuthHandler(service *services.AuthService) *AuthHandler {
	return &AuthHandler{service: service}
}

func (h *AuthHandler) Login(w http.ResponseWriter, r *http.Request) {
	var input models.LoginRequest
	if err := utils.DecodeJSON(r, &input); err != nil {
		utils.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}

	token, err := h.service.Login(input.Login, input.Password)
	if err != nil {
		utils.WriteError(w, http.StatusUnauthorized, err.Error())
		return
	}

	utils.WriteJSON(w, http.StatusOK, models.LoginResponse{Token: token})
}
