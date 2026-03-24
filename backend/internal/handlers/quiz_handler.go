package handlers

import (
	"net/http"

	"nemanskaya-iskra/backend/internal/models"
	"nemanskaya-iskra/backend/internal/services"
	"nemanskaya-iskra/backend/internal/utils"
)

type QuizHandler struct {
	service *services.QuizService
}

func NewQuizHandler(service *services.QuizService) *QuizHandler {
	return &QuizHandler{service: service}
}

func (h *QuizHandler) Recommend(w http.ResponseWriter, r *http.Request) {
	var input models.QuizRequest
	if err := utils.DecodeJSON(r, &input); err != nil {
		utils.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	response, err := h.service.Recommend(input)
	if err != nil {
		utils.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	utils.WriteJSON(w, http.StatusOK, response)
}
