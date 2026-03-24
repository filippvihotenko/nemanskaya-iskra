import { useEffect, useState } from "react";
import AdminGuard from "../../components/AdminGuard";
import { apiRequest } from "../../api/client";

const emptyProduct = {
  name: "",
  category: "",
  short_description: "",
  full_description: "",
  technology: "",
  application_area: "",
  price_segment: "medium",
  price: "",
  image_url: "",
  is_active: true
};

const labelMap = {
  name: "Название",
  category: "Категория",
  short_description: "Краткое описание",
  full_description: "Полное описание",
  technology: "Технология",
  application_area: "Область применения",
  price_segment: "Ценовой сегмент",
  price: "Цена",
  image_url: "URL изображения"
};

export default function AdminDashboardPage() {
  return (
    <AdminGuard>
      <AdminDashboard />
    </AdminGuard>
  );
}

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [requests, setRequests] = useState([]);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const token = localStorage.getItem("admin_token");
  const authHeaders = { Authorization: `Bearer ${token}` };

  const loadData = async () => {
    try {
      const [productsData, requestsData] = await Promise.all([
        apiRequest("/admin/products", { headers: authHeaders }),
        apiRequest("/admin/requests", { headers: authHeaders })
      ]);
      setProducts(productsData);
      setRequests(requestsData);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price)
      };
      if (editingId) {
        await apiRequest(`/admin/products/${editingId}`, {
          method: "PUT",
          headers: authHeaders,
          body: JSON.stringify(payload)
        });
      } else {
        await apiRequest("/admin/products", {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify(payload)
        });
      }
      setProductForm(emptyProduct);
      setEditingId(null);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/admin/products/${id}`, {
        method: "DELETE",
        headers: authHeaders
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await apiRequest(`/admin/requests/${id}/status`, {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ status })
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <span className="eyebrow">Административная часть</span>
          <h1>Управление продуктами и заявками</h1>
        </div>
        <button
          className="button ghost"
          onClick={() => {
            localStorage.removeItem("admin_token");
            window.location.href = "/admin/login";
          }}
        >
          Выйти
        </button>
      </header>

      {error && <div className="alert error">{error}</div>}

      <section className="admin-grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2>{editingId ? "Редактирование продукта" : "Новый продукт"}</h2>
          {Object.entries(productForm).map(([key, value]) =>
            key === "is_active" ? (
              <label key={key} className="checkbox">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                />
                Активен
              </label>
            ) : key === "full_description" || key === "short_description" ? (
              <label key={key}>
                {labelMap[key]}
                <textarea
                  rows={key === "full_description" ? 4 : 3}
                  value={value}
                  onChange={(e) => setProductForm({ ...productForm, [key]: e.target.value })}
                />
              </label>
            ) : (
              <label key={key}>
                {labelMap[key]}
                <input
                  type={key === "price" ? "number" : "text"}
                  value={value}
                  onChange={(e) => setProductForm({ ...productForm, [key]: e.target.value })}
                />
              </label>
            )
          )}
          <div className="actions-row">
            <button type="submit" className="button">{editingId ? "Сохранить" : "Создать"}</button>
            <button type="button" className="button ghost" onClick={() => { setEditingId(null); setProductForm(emptyProduct); }}>
              Очистить
            </button>
          </div>
        </form>

        <div className="card table-card">
          <h2>Список продуктов</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Название</th>
                  <th>Категория</th>
                  <th>Сегмент</th>
                  <th>Цена</th>
                  <th>Статус</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{product.price_segment}</td>
                    <td>{Number(product.price).toLocaleString("ru-RU")} $</td>
                    <td>{product.is_active ? "active" : "inactive"}</td>
                    <td className="table-actions">
                      <button className="link-button" onClick={() => { setEditingId(product.id); setProductForm(product); }}>
                        Редактировать
                      </button>
                      <button className="link-button danger" onClick={() => handleDelete(product.id)}>
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="card table-card">
        <h2>Заявки</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Дата</th>
                <th>Клиент</th>
                <th>Компания</th>
                <th>Продукт</th>
                <th>Рекомендация</th>
                <th>Окупаемость</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((item) => (
                <tr key={item.id}>
                  <td>{new Date(item.created_at).toLocaleDateString("ru-RU")}</td>
                  <td>{item.name}</td>
                  <td>{item.company_name}</td>
                  <td>{item.product_name || "—"}</td>
                  <td>{item.recommended_product_name || "—"}</td>
                  <td>{item.payback_months ? `${Number(item.payback_months).toFixed(1)} мес.` : "—"}</td>
                  <td>
                    <select value={item.status} onChange={(e) => handleStatusChange(item.id, e.target.value)}>
                      <option value="new">new</option>
                      <option value="in_progress">in_progress</option>
                      <option value="processed">processed</option>
                      <option value="closed">closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
