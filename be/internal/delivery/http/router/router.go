package router

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"pokemon-be/internal/delivery/http/handler"
	"pokemon-be/internal/usecase"
)

func NewEngine(getPokemonUseCase *usecase.GetPokemonUseCase) *gin.Engine {
	r := gin.Default()
	pokemonHandler := handler.NewPokemonHandler(getPokemonUseCase)

	v1 := r.Group("/api/v1")
	{
		v1.GET("/health", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{"status": "ok"})
		})
		v1.GET("/pokemon/:name", pokemonHandler.GetByName)
	}

	return r
}
