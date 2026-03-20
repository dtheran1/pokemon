package handler

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"

	"pokemon-be/internal/usecase"
)

type PokemonHandler struct {
	getByNameUseCase *usecase.GetPokemonUseCase
	listUseCase      *usecase.ListPokemonUseCase
}

func NewPokemonHandler(
	getByNameUseCase *usecase.GetPokemonUseCase,
	listUseCase *usecase.ListPokemonUseCase,
) *PokemonHandler {
	return &PokemonHandler{
		getByNameUseCase: getByNameUseCase,
		listUseCase:      listUseCase,
	}
}

func (h *PokemonHandler) GetByName(c *gin.Context) {
	name := c.Param("name")
	pokemon, err := h.getByNameUseCase.Execute(c.Request.Context(), name)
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

func (h *PokemonHandler) List(c *gin.Context) {
	limit := 24
	offset := 0

	if rawLimit := c.Query("limit"); rawLimit != "" {
		parsedLimit, err := strconv.Atoi(rawLimit)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "limit must be a number"})
			return
		}
		limit = parsedLimit
	}

	if rawOffset := c.Query("offset"); rawOffset != "" {
		parsedOffset, err := strconv.Atoi(rawOffset)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "offset must be a number"})
			return
		}
		offset = parsedOffset
	}

	list, err := h.listUseCase.Execute(c.Request.Context(), limit, offset)
	if err != nil {
		msg := err.Error()
		status := http.StatusInternalServerError

		if strings.Contains(msg, "limit") || strings.Contains(msg, "offset") {
			status = http.StatusBadRequest
		}

		c.JSON(status, gin.H{"error": msg})
		return
	}

	c.JSON(http.StatusOK, list)
}
