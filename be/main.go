package main

import (
	"log"
	"net/http"
	"os"
	"time"

	"pokemon-be/internal/delivery/http/router"
	"pokemon-be/internal/infrastructure/pokeapi"
	"pokemon-be/internal/usecase"
)

func main() {
	baseURL := os.Getenv("POKEAPI_BASE_URL")
	if baseURL == "" {
		baseURL = "https://pokeapi.co/api/v2"
	}

	client := &http.Client{Timeout: 10 * time.Second}
	pokemonRepository := pokeapi.NewPokemonClient(client, baseURL)
	pokemonUseCase := usecase.NewGetPokemonUseCase(pokemonRepository)
	listPokemonUseCase := usecase.NewListPokemonUseCase(pokemonRepository)

	r := router.NewEngine(pokemonUseCase, listPokemonUseCase)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("server running on http://localhost:%s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("failed to run server: %v", err)
	}
}
