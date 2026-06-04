// import Navbar from "../components/layout/Navbar";
// import Hero from "../components/layout/Hero";
// import Footer from "../components/layout/Footer";

// function Home() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <Footer />
//     </>
//   );
// }

// export default Home;

import { Container, Carousel, Row, Col } from "react-bootstrap";

const menu_makanan = [
  {
    id: 1,
    name: "Makanan",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
  {
    id: 2,
    name: "Minuman",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
  {
    id: 3,
    name: "Dessert",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
  {
    id: 4,
    name: "Snack",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
  {
    id: 5,
    name: "Seafood",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
  {
    id: 6,
    name: "Paket Hemat",
    image:
      "https://img.magnific.com/foto-premium/makanan-restoran-foto-menu-restoran-untuk-makanan-menu-untuk-bir_830198-6816.jpg",
  },
];

function Home() {
  return (
    <section>
      <div>
        <Carousel data-bs-theme="dark">
          <Carousel.Item>
            <img
              className="d-block w-100"
              style={{ height: "500px", objectFit: "fit" }}
              src="https://www.goldendragonhouseware.com/timthumb.php?src=files/recipe/CDBSp-6-tips-dan-variasi-cara-menghidangkan-makanan-ala-restoran-mewah.jpg&w=&h=470&zc=1"
              alt="first slide"
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              src="https://i0.wp.com/athaya.co.id/wp-content/uploads/2024/03/restoran-mewah-di-jakarta.webp?fit=840%2C560&ssl=1"
              alt="first slide"
            />
          </Carousel.Item>
        </Carousel>

        <Container>
          <Row style={{ marginTop: "50px" }}>
            <Col sm={4}>
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdG9yYW4lMjBtYWhhbHxlbnwwfHwwfHx8MA%3D%3D"
                style={{ borderRadius: "10px", height: "250px" }}
                alt=""
              />
            </Col>
            <Col sm={8} style={{ alignContent: "center" }}>
              <h3> Selamat Datang di Restoran Mini Course</h3>
              <p>
                Restoran Mini Course telah berdiri sejak tahun 1999 hingga saat
                ini. Kami bergerak dibagian mengelola makanan bintang lima
                dengan harga yang merakyat, dimana alasan untuk mendirikan rumah
                makan ini karena seiring perkembangan jaman kebanyakan orang
                menginginkan makanan mewah dengan harga yang terjangkau.
              </p>
            </Col>
          </Row>
          <h1 style={{ textAlign: "center", marginTop: "50px" }}>
            Daftar Menu Kami
          </h1>

          <Row style={{ marginTop: "50px", padding: "5px" }}>
            {menu_makanan.map((item) => (
              <Col
                sm={2}
                key={item.id}
                style={{
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    borderRadius: "10px",
                    width: "200px",
                    height: "150px",
                    transition: "0.3s",
                  }}
                />
                <p
                  style={{
                    marginTop: "10px",
                    fontWeight: "600",
                  }}
                >
                  {item.name}
                </p>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </section>
  );
}

export default Home;
