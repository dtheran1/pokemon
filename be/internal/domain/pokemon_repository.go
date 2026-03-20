package domain

import "context"

type PokemonRepository interface {
	GetByName(ctx context.Context, name string) (Pokemon, error)
}
