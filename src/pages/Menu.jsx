import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  InputGroup,
  Form,
  Pagination,
} from "react-bootstrap";
import { Search } from "react-bootstrap-icons";

const menu_makanan = [
  {
    id: 1,
    name: "Makanan",
    description: "Menu makanan terbaik",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 2,
    name: "Minuman",
    description: "Minuman segar",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 3,
    name: "Dessert",
    description: "Dessert manis",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 4,
    name: "Snack",
    description: "Snack ringan",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 5000,
  },
  {
    id: 5,
    name: "Seafood",
    description: "Seafood segar",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 6,
    name: "Paket Hemat",
    description: "Paket ekonomis",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 7,
    name: "Burger",
    description: "Burger spesial",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 8,
    name: "Pizza",
    description: "Pizza Italia",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
  {
    id: 9,
    name: "Steak",
    description: "Steak premium",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
    harga: 30000,
  },
];

function Menu() {
  const [quantity, setQuantity] = useState(1);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const filteredMenu = menu_makanan.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredMenu.length / itemsPerPage);

  const currentItems = filteredMenu.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const plusQuantity = (id) => {
    setQuantity((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const minQuantity = (id) => {
    setQuantity((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 1) - 1, 1),
    }));
  };

  return (
    <section>
      <Container>
        <Row className="mb-4 mt-5">
          <Col md={12}>
            <InputGroup size="lg">
              <InputGroup.Text>
                <Search />
              </InputGroup.Text>

              <Form.Control
                type="text"
                placeholder="Cari nama makanan..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </InputGroup>
          </Col>
        </Row>

        <Row>
          {currentItems.length > 0 ? (
            currentItems.map((item) => (
              <Col sm={4} key={item.id} className="mb-4">
                <Card
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={item.image}
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>

                    <Card.Text>{item.description}</Card.Text>

                    {/* <Card.Text style={{ textAlign: "end"}}>Rp.{item.harga}</Card.Text> */}
                    <Row style={{ padding: "10px"}}>
                      <Col sm={6}>
                        <Button
                          variant="light"
                          size="sm"
                          onClick={() => minQuantity(item.id)}
                        >
                          -
                        </Button>

                        <span>{quantity[item.id] || 1}</span>

                        <Button
                          variant="light"
                          size="sm"
                          onClick={() => plusQuantity(item.id)}
                        >
                          +
                        </Button>
                      </Col>
                      <Col sm={6}>
                        <Card.Text style={{ textAlign: "end" }}>
                          Rp.{item.harga}
                        </Card.Text>
                      </Col>
                    </Row>

                    <Button variant="danger" className="w-100">
                      🛒 Beli
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center py-5">
                <h5>Menu tidak ditemukan</h5>
              </div>
            </Col>
          )}
        </Row>
        {totalPages > 1 && (
          <Row className="mt-4 mb-5">
            <Col className="d-flex justify-content-center">
              <Pagination>
                <Pagination.Prev
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                />

                {[...Array(totalPages)].map((_, index) => (
                  <Pagination.Item
                    key={index}
                    active={currentPage === index + 1}
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </Pagination.Item>
                ))}

                <Pagination.Next
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                />
              </Pagination>
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
}

export default Menu;
