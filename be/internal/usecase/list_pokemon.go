package usecase

import (
	"context"
	"fmt"

	"pokemon-be/internal/domain"
)

type ListPokemonUseCase struct {
	repository domain.PokemonRepository
}

func NewListPokemonUseCase(repository domain.PokemonRepository) *ListPokemonUseCase {
	return &ListPokemonUseCase{repository: repository}
}

func (uc *ListPokemonUseCase) Execute(ctx context.Context, limit, offset int) (domain.PokemonList, error) {
	if limit <= 0 || limit > 200 {
		return domain.PokemonList{}, fmt.Errorf("limit must be between 1 and 200")
	}

	if offset < 0 {
		return domain.PokemonList{}, fmt.Errorf("offset must be 0 or greater")
	}

	return uc.repository.List(ctx, limit, offset)
}
