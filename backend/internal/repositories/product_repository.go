package repositories

import (
	"database/sql"
	"errors"

	"nemanskaya-iskra/backend/internal/models"
)

type ProductRepository struct {
	db *sql.DB
}

func NewProductRepository(db *sql.DB) *ProductRepository {
	return &ProductRepository{db: db}
}

func (r *ProductRepository) List(activeOnly bool) ([]models.Product, error) {
	query := `SELECT id, name, category, short_description, full_description, technology, application_area, price_segment, price, image_url, is_active FROM products`
	if activeOnly {
		query += ` WHERE is_active = true`
	}
	query += ` ORDER BY id`

	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	products := make([]models.Product, 0)
	for rows.Next() {
		var product models.Product
		if err := rows.Scan(&product.ID, &product.Name, &product.Category, &product.ShortDescription, &product.FullDescription, &product.Technology, &product.ApplicationArea, &product.PriceSegment, &product.Price, &product.ImageURL, &product.IsActive); err != nil {
			return nil, err
		}
		products = append(products, product)
	}

	return products, rows.Err()
}

func (r *ProductRepository) GetByID(id int64) (*models.Product, error) {
	var product models.Product
	err := r.db.QueryRow(`
		SELECT id, name, category, short_description, full_description, technology, application_area, price_segment, price, image_url, is_active
		FROM products
		WHERE id = $1
	`, id).Scan(&product.ID, &product.Name, &product.Category, &product.ShortDescription, &product.FullDescription, &product.Technology, &product.ApplicationArea, &product.PriceSegment, &product.Price, &product.ImageURL, &product.IsActive)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &product, nil
}

func (r *ProductRepository) Create(product *models.Product) error {
	return r.db.QueryRow(`
		INSERT INTO products (name, category, short_description, full_description, technology, application_area, price_segment, price, image_url, is_active)
		VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
		RETURNING id
	`, product.Name, product.Category, product.ShortDescription, product.FullDescription, product.Technology, product.ApplicationArea, product.PriceSegment, product.Price, product.ImageURL, product.IsActive).Scan(&product.ID)
}

func (r *ProductRepository) Update(id int64, product *models.Product) error {
	_, err := r.db.Exec(`
		UPDATE products
		SET name = $1, category = $2, short_description = $3, full_description = $4, technology = $5,
		    application_area = $6, price_segment = $7, price = $8, image_url = $9, is_active = $10
		WHERE id = $11
	`, product.Name, product.Category, product.ShortDescription, product.FullDescription, product.Technology, product.ApplicationArea, product.PriceSegment, product.Price, product.ImageURL, product.IsActive, id)
	return err
}

func (r *ProductRepository) Delete(id int64) error {
	_, err := r.db.Exec(`DELETE FROM products WHERE id = $1`, id)
	return err
}
