package usecase

import (
	"context"
	"fmt"
	"strings"

	"pokemon-be/internal/domain"
)

type GetPokemonUseCase struct {
	repository domain.PokemonRepository
}

func NewGetPokemonUseCase(repository domain.PokemonRepository) *GetPokemonUseCase {
	return &GetPokemonUseCase{repository: repository}
}

func (uc *GetPokemonUseCase) Execute(ctx context.Context, name string) (domain.Pokemon, error) {
	trimmed := strings.TrimSpace(name)
	if trimmed == "" {
		return domain.Pokemon{}, fmt.Errorf("pokemon name is required")
	}

	return uc.repository.GetByName(ctx, strings.ToLower(trimmed))
}
