package repositories

import (
	"database/sql"
	"errors"

	"nemanskaya-iskra/backend/internal/models"
)

type AdminRepository struct {
	db *sql.DB
}

func NewAdminRepository(db *sql.DB) *AdminRepository {
	return &AdminRepository{db: db}
}

func (r *AdminRepository) GetByLogin(login string) (*models.AdminUser, error) {
	var user models.AdminUser
	err := r.db.QueryRow(`SELECT id, login, password_hash FROM admin_users WHERE login = $1`, login).
		Scan(&user.ID, &user.Login, &user.PasswordHash)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &user, nil
}
