package repositories

import (
	"database/sql"

	"nemanskaya-iskra/backend/internal/models"
)

type RequestRepository struct {
	db *sql.DB
}

func NewRequestRepository(db *sql.DB) *RequestRepository {
	return &RequestRepository{db: db}
}

func (r *RequestRepository) Create(request *models.Request) error {
	return r.db.QueryRow(`
		INSERT INTO requests (name, company_name, phone, email, comment, product_id, recommended_product_id, payback_months, status)
		VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
		RETURNING id, created_at
	`, request.Name, request.CompanyName, request.Phone, request.Email, request.Comment, request.ProductID, request.RecommendedProductID, request.PaybackMonths, request.Status).
		Scan(&request.ID, &request.CreatedAt)
}

func (r *RequestRepository) List() ([]models.Request, error) {
	rows, err := r.db.Query(`
		SELECT r.id, r.name, r.company_name, r.phone, r.email, r.comment, r.product_id, r.recommended_product_id, r.payback_months, r.created_at, r.status,
		       p.name AS product_name, rp.name AS recommended_product_name
		FROM requests r
		LEFT JOIN products p ON p.id = r.product_id
		LEFT JOIN products rp ON rp.id = r.recommended_product_id
		ORDER BY r.created_at DESC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	requests := make([]models.Request, 0)
	for rows.Next() {
		var request models.Request
		if err := rows.Scan(
			&request.ID,
			&request.Name,
			&request.CompanyName,
			&request.Phone,
			&request.Email,
			&request.Comment,
			&request.ProductID,
			&request.RecommendedProductID,
			&request.PaybackMonths,
			&request.CreatedAt,
			&request.Status,
			&request.ProductName,
			&request.RecommendedName,
		); err != nil {
			return nil, err
		}
		requests = append(requests, request)
	}
	return requests, rows.Err()
}

func (r *RequestRepository) UpdateStatus(id int64, status string) error {
	_, err := r.db.Exec(`UPDATE requests SET status = $1 WHERE id = $2`, status, id)
	return err
}
