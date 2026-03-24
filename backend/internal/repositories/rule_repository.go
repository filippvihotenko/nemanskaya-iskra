package repositories

import (
	"database/sql"

	"nemanskaya-iskra/backend/internal/models"
)

type RuleRepository struct {
	db *sql.DB
}

func NewRuleRepository(db *sql.DB) *RuleRepository {
	return &RuleRepository{db: db}
}

func (r *RuleRepository) FindRecommendation(businessType, goal, budgetLevel string) (*models.Rule, error) {
	queries := []struct {
		query string
		args  []any
	}{
		{
			query: `
				SELECT id, business_type, goal, budget_level, product_id, explanation
				FROM rules
				WHERE business_type = $1 AND goal = $2 AND budget_level = $3
				LIMIT 1
			`,
			args: []any{businessType, goal, budgetLevel},
		},
		{
			query: `
				SELECT id, business_type, goal, budget_level, product_id, explanation
				FROM rules
				WHERE business_type = $1 AND goal = $2
				ORDER BY CASE WHEN budget_level = $3 THEN 0 ELSE 1 END, id
				LIMIT 1
			`,
			args: []any{businessType, goal, budgetLevel},
		},
		{
			query: `
				SELECT id, business_type, goal, budget_level, product_id, explanation
				FROM rules
				WHERE business_type = $1
				ORDER BY CASE WHEN goal = $2 THEN 0 ELSE 1 END, CASE WHEN budget_level = $3 THEN 0 ELSE 1 END, id
				LIMIT 1
			`,
			args: []any{businessType, goal, budgetLevel},
		},
	}

	for _, item := range queries {
		var rule models.Rule
		err := r.db.QueryRow(item.query, item.args...).Scan(&rule.ID, &rule.BusinessType, &rule.Goal, &rule.BudgetLevel, &rule.ProductID, &rule.Explanation)
		if err == nil {
			return &rule, nil
		}
		if err != sql.ErrNoRows {
			return nil, err
		}
	}

	return nil, nil
}
