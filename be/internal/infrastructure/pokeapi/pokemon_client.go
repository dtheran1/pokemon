package pokeapi

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"strings"

	"pokemon-be/internal/domain"
)

type PokemonClient struct {
	httpClient *http.Client
	baseURL    string
}

func NewPokemonClient(httpClient *http.Client, baseURL string) *PokemonClient {
	return &PokemonClient{
		httpClient: httpClient,
		baseURL:    strings.TrimRight(baseURL, "/"),
	}
}

type pokeAPIResponse struct {
	ID     int    `json:"id"`
	Name   string `json:"name"`
	Height int    `json:"height"`
	Weight int    `json:"weight"`
	Types  []struct {
		Type struct {
			Name string `json:"name"`
		} `json:"type"`
	} `json:"types"`
}

type pokeAPIListResponse struct {
	Count   int `json:"count"`
	Next    string
	Prev    string `json:"previous"`
	Results []struct {
		Name string `json:"name"`
		URL  string `json:"url"`
	} `json:"results"`
}

func (c *PokemonClient) GetByName(ctx context.Context, name string) (domain.Pokemon, error) {
	endpoint := fmt.Sprintf("%s/pokemon/%s", c.baseURL, url.PathEscape(name))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return domain.Pokemon{}, fmt.Errorf("build request: %w", err)
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return domain.Pokemon{}, fmt.Errorf("pokeapi request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusNotFound {
		return domain.Pokemon{}, fmt.Errorf("pokemon not found")
	}

	if resp.StatusCode != http.StatusOK {
		return domain.Pokemon{}, fmt.Errorf("pokeapi returned status %d", resp.StatusCode)
	}

	var payload pokeAPIResponse
	if err := json.NewDecoder(resp.Body).Decode(&payload); err != nil {
		return domain.Pokemon{}, fmt.Errorf("decode response: %w", err)
	}

	types := make([]string, 0, len(payload.Types))
	for _, item := range payload.Types {
		types = append(types, item.Type.Name)
	}

	return domain.Pokemon{
		ID:     payload.ID,
		Name:   payload.Name,
		Height: payload.Height,
		Weight: payload.Weight,
		Types:  types,
	}, nil
}

func (c *PokemonClient) List(ctx context.Context, limit, offset int) (domain.PokemonList, error) {
	endpoint := fmt.Sprintf("%s/pokemon?limit=%d&offset=%d", c.baseURL, limit, offset)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return domain.PokemonList{}, fmt.Errorf("build list request: %w", err)
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return domain.PokemonList{}, fmt.Errorf("pokeapi list request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return domain.PokemonList{}, fmt.Errorf("pokeapi returned status %d", resp.StatusCode)
	}

	var payload pokeAPIListResponse
	if err := json.NewDecoder(resp.Body).Decode(&payload); err != nil {
		return domain.PokemonList{}, fmt.Errorf("decode list response: %w", err)
	}

	results := make([]domain.PokemonListItem, 0, len(payload.Results))
	for _, item := range payload.Results {
		results = append(results, domain.PokemonListItem{
			Name: item.Name,
			URL:  item.URL,
		})
	}

	return domain.PokemonList{
		Count:   payload.Count,
		Next:    payload.Next,
		Prev:    payload.Prev,
		Results: results,
	}, nil
}
