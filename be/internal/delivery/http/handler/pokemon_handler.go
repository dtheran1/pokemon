package handler

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"

	"pokemon-be/internal/usecase"
)

type PokemonHandler struct {
	useCase *usecase.GetPokemonUseCase
}

func NewPokemonHandler(useCase *usecase.GetPokemonUseCase) *PokemonHandler {
	return &PokemonHandler{useCase: useCase}
}

func (h *PokemonHandler) GetByName(c *gin.Context) {
	name := c.Param("name")
	pokemon, err := h.useCase.Execute(c.Request.Context(), name)
	if err != nil {
		msg := err.Error()
		status := http.StatusInternalServerError

		switch {
		case strings.Contains(msg, "required"):
			status = http.StatusBadRequest
		case strings.Contains(msg, "not found"):
			status = http.StatusNotFound
		}

		c.JSON(status, gin.H{"error": msg})
		return
	}

	c.JSON(http.StatusOK, pokemon)
}
