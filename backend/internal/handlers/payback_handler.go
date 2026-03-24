package handlers

import (
	"net/http"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/services"
	"nemanskaya-iskra/backend/internal/utils"
)

type PaybackHandler struct {
	service *services.PaybackService
}

func NewPaybackHandler(service *services.PaybackService) *PaybackHandler {
	return &PaybackHandler{service: service}
}

func (h *PaybackHandler) Calculate(w http.ResponseWriter, r *http.Request) {
	var input models.PaybackRequest
	if err := utils.DecodeJSON(r, &input); err != nil {
		utils.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	response, err := h.service.Calculate(input)
	if err != nil {
		utils.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	utils.WriteJSON(w, http.StatusOK, response)
}
