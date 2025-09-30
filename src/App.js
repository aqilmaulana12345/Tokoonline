
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Button, Card, Row, Col, ButtonGroup, Modal, Offcanvas,Carousel, Image  } from 'react-bootstrap';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate, Link } from 'react-router-dom';
import './sidebar.css';   // <--- tambahin ini
import {

  FiPhone,

  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiShoppingBag,
  FiMail,
} from "react-icons/fi";

function App() {
  const products = [
    { id: 1, name: "Laptop Gaming", price: "Rp 12.500.000", category: "Laptop", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "Sneakers Trendy", price: "Rp 750.000", category: "Fashion", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop" },
    { id: 3, name: "Headphone Wireless", price: "Rp 1.250.000", category: "Elektronik", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 4, name: "Jam Tangan Pria", price: "Rp 950.000", category: "Fashion", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop" },
    { id: 5, name: "Kamera DSLR", price: "Rp 8.900.000", category: "Elektronik", img: "https://images.unsplash.com/photo-1648783761411-e348070c914d?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 6, name: "Tas Wanita", price: "Rp 650.000", category: "Fashion", img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop" },
    { id: 7, name: "Sepeda Gunung", price: "Rp 3.200.000", category: "Sepeda", img: "https://plus.unsplash.com/premium_photo-1677564626330-d68fabb71930?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 8, name: "Peralatan Masak", price: "Rp 550.000", category: "Rumah Tangga", img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800&auto=format&fit=crop" },
  ];
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/product/:id" element={<ProductDetail products={products} />} />
      </Routes>
    </Router>
  );
}

// Sidebar Component
function Sidebar() {
  const [show, setShow] = useState(false);
  

  return (
    <>
 <Navbar bg="light" expand={false} fixed="top" className="shadow-sm">
  <Container fluid>
    {/* Tombol hamburger */}
    <Button variant="outline-primary" onClick={() => setShow(true)}>
      ☰
    </Button>

    {/* Brand */}
    <Navbar.Brand as={Link} to="/" className="ms-3 fw-bold">
      MarketPlace
    </Navbar.Brand>

    {/* Tombol kanan */}
    <div className="ms-auto d-flex gap-2 auth-btn-group">
  <Button as={Link} to="/login" variant="outline-success" className="auth-btn">
    Login
  </Button>
  <Button as={Link} to="/signup" variant="primary" className="auth-btn">
    Sign Up
  </Button>
</div>


  </Container>
</Navbar>


      <Offcanvas
    show={show}
    onHide={() => setShow(false)}
    backdrop={true}
    placement="start"   // 👈 biar muncul dari kiri
  >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/" onClick={() => setShow(false)}>Home</Nav.Link>
            <Nav.Link as={Link} to="/product/1" onClick={() => setShow(false)}>Produk</Nav.Link>
            <Nav.Link as={Link} to="/#about" onClick={() => setShow(false)}>Tentang</Nav.Link>
            <Nav.Link as={Link} to="/#contact" onClick={() => setShow(false)}>Kontak</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

function Home({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const categories = ["All", "Laptop", "Fashion", "Elektronik", "Sepeda", "Rumah Tangga"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

      const [showModal, setShowModal] = useState(false);
      const [modalImg, setModalImg] = useState(null);
      
    
      const handleOpenModal = (img) => {
        setModalImg(img);
        setShowModal(true);
      };
    

  return (
    <div>
      {/* Sidebar */}
      <Sidebar />

      {/* Hero */}
      <header className="bg-light text-dark" style={{ marginTop: "56px", padding: "2rem 0" }}>
        <Container className="text-center">
          <h1 className="display-4 fw-bold">Welcome to MarketPlace</h1>
          <p className="lead">Temukan berbagai produk terbaik dari penjual terpercaya dengan harga menarik!</p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button variant="primary" size="lg">Mulai Belanja</Button>
            <Button variant="outline-primary" size="lg">Jadi Seller</Button>
          </div>
        </Container>
      </header>

      {/* Produk */}
      <Container className="my-5">
        <h2 className="mb-4 text-center">Produk Unggulan</h2>

        <div className="d-flex justify-content-center mb-4">
  <ButtonGroup>
    {categories.map((cat) => (
      <Button
        key={cat}
        variant={selectedCategory === cat ? "primary" : "outline-primary"}
        onClick={() => setSelectedCategory(cat)}
        className="category-btn"
      >
        {cat}
      </Button>
    ))}
  </ButtonGroup>
</div>


        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
  {filteredProducts.map((product) => (
    <Col key={product.id}>
      <Card className="h-100 shadow-sm position-relative">
        {/* Badge Diskon */}
        <span className="badge bg-danger position-absolute top-0 start-0 m-2">
          -20%
        </span>

        <Card.Img
  variant="top"
  src={product.img}
  style={{ cursor: "pointer" }}
  onClick={() => handleOpenModal(product.img)}
/>


        <Card.Body className="d-flex flex-column">
          <Card.Title>{product.name}</Card.Title>

          {/* Rating */}
          <div className="text-warning mb-2">
            ⭐⭐⭐⭐☆ <small className="text-muted">(120)</small>
          </div>

          <Card.Text className="fw-bold text-primary">{product.price}</Card.Text>
          
          <Button
            variant="success"
            className="mt-auto"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            Tambah ke Keranjang
          </Button>
        </Card.Body>
      </Card>
    </Col>
  ))}
  
</Row>

<Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
          <Modal.Body className="text-center">
            <img src={modalImg} alt="Product" className="img-fluid" />
          </Modal.Body>
        </Modal>
        
      </Container>
      {/* Kategori Populer */}
<Container className="my-5">
  <h2 className="mb-4 text-center">Kategori Populer</h2>
  <Row className="text-center g-4">
    <Col>
      <div className="p-4 shadow-sm rounded bg-light">
        🖥️ <h5 className="mt-2">Laptop</h5>
      </div>
    </Col>
    <Col>
      <div className="p-4 shadow-sm rounded bg-light">
        👟 <h5 className="mt-2">Fashion</h5>
      </div>
    </Col>
    <Col>
      <div className="p-4 shadow-sm rounded bg-light">
        📷 <h5 className="mt-2">Elektronik</h5>
      </div>
    </Col>
    <Col>
      <div className="p-4 shadow-sm rounded bg-light">
        🚲 <h5 className="mt-2">Olahraga</h5>
      </div>
    </Col>
  </Row>
</Container>

{/* Testimoni Pelanggan */}
<Container className="my-5">
  <h2 className="mb-4 text-center">Apa Kata Pelanggan?</h2>
  <Carousel 
  indicators={false}   // sembunyikan bulatan
  controls={true}      // pastikan tombol next/prev aktif
  interval={4000}      // auto-slide tiap 4 detik
  pause="hover"        // berhenti saat kursor di atas
  wrap={true}          // balik lagi ke awal setelah slide terakhir
>
    <Carousel.Item>
      <Row className="g-4 justify-content-center">
        <Col md={4}>
          <Card className="h-100 shadow-sm text-center p-3">
            <Image
              src="https://randomuser.me/api/portraits/men/32.jpg"
              roundedCircle
              width={80}
              height={80}
              className="mx-auto mb-3"
            />
            <Card.Body>
              <Card.Text>
                ⭐⭐⭐⭐⭐ <br />
                “Pelayanan cepat, barang sesuai deskripsi. Sangat puas belanja di sini!”
              </Card.Text>
              <footer className="blockquote-footer">Andi, Jakarta</footer>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm text-center p-3">
            <Image
              src="https://randomuser.me/api/portraits/women/45.jpg"
              roundedCircle
              width={80}
              height={80}
              className="mx-auto mb-3"
            />
            <Card.Body>
              <Card.Text>
                ⭐⭐⭐⭐☆ <br />
                “Produk berkualitas dengan harga terjangkau. Recommended seller!”
              </Card.Text>
              <footer className="blockquote-footer">Siti, Bandung</footer>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm text-center p-3">
            <Image
              src="https://randomuser.me/api/portraits/men/12.jpg"
              roundedCircle
              width={80}
              height={80}
              className="mx-auto mb-3"
            />
            <Card.Body>
              <Card.Text>
                ⭐⭐⭐⭐⭐ <br />
                “Sudah beberapa kali order, selalu memuaskan. Next time order lagi 👍.”
              </Card.Text>
              <footer className="blockquote-footer">Budi, Surabaya</footer>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Carousel.Item>

    {/* Tambahin slide lagi */}
    <Carousel.Item>
      <Row className="g-4 justify-content-center">
        <Col md={4}>
          <Card className="h-100 shadow-sm text-center p-3">
            <Image
              src="https://randomuser.me/api/portraits/women/60.jpg"
              roundedCircle
              width={80}
              height={80}
              className="mx-auto mb-3"
            />
            <Card.Body>
              <Card.Text>
                ⭐⭐⭐⭐☆ <br />
                “Packing rapi, barang sampai cepat. Good job seller!”
              </Card.Text>
              <footer className="blockquote-footer">Lina, Medan</footer>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm text-center p-3">
            <Image
              src="https://randomuser.me/api/portraits/men/80.jpg"
              roundedCircle
              width={80}
              height={80}
              className="mx-auto mb-3"
            />
            <Card.Body>
              <Card.Text>
                ⭐⭐⭐⭐⭐ <br />
                “Belanja jadi gampang, produk selalu sesuai. Mantap!”
              </Card.Text>
              <footer className="blockquote-footer">Rudi, Yogyakarta</footer>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Carousel.Item>
  </Carousel>
</Container>
<footer className="bg-light text-dark mt-5 pt-5 pb-3 border-top">
        <Container>
          <Row className="gy-4">
            {/* Brand */}
            <Col md={4}>
              <h4 className="fw-bold mb-3">
                <FiShoppingBag className="me-2" />
                TokoKu
              </h4>
              <p>
                Belanja mudah dan terpercaya. Produk terbaik untuk kebutuhanmu,
                kapan saja dan di mana saja.
              </p>
            </Col>

            {/* Navigasi */}
            <Col md={2}>
              <h5 className="fw-bold mb-3">Navigasi</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-dark text-decoration-none">Home</Link></li>
                <li><Link to="/product/1" className="text-dark text-decoration-none">Produk</Link></li>
                <li><Link to="/#about" className="text-dark text-decoration-none">Tentang</Link></li>
                <li><Link to="/#contact" className="text-dark text-decoration-none">Kontak</Link></li>
              </ul>
            </Col>

            {/* Kontak */}
            <Col md={3}>
              <h5 className="fw-bold mb-3">Kontak</h5>
              <p><FiMail className="me-2" /> support@tokoku.com</p>
              <p><FiPhone className="me-2" /> +62 812 3456 7890</p>
            </Col>

            {/* Sosial Media */}
            <Col md={3}>
              <h5 className="fw-bold mb-3">Ikuti Kami</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-dark fs-4"><FiFacebook /></a>
                <a href="#" className="text-dark fs-4"><FiInstagram /></a>
                <a href="#" className="text-dark fs-4"><FiTwitter /></a>
              </div>
            </Col>
          </Row>

          <hr className="border-secondary my-4" />
          <p className="text-center mb-0">
            © {new Date().getFullYear()} TokoKu. All rights reserved.
          </p>
        </Container>
      </footer>

    </div>
  );
}

function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); // 👈 tambahin ini

  if (!product) {
    return (
      <Container style={{ marginTop: "80px" }}>
        <h2>Produk tidak ditemukan</h2>
      </Container>
    );
  }

  return (
    <Container style={{ marginTop: "80px" }}>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow">
            <Card.Img variant="top" src={product.img} />
            <Card.Body>
              <Card.Title>{product.name}</Card.Title>
              <Card.Text className="fw-bold text-primary">{product.price}</Card.Text>
              <Card.Text>
                Ini adalah halaman detail untuk <strong>{product.name}</strong>.
              </Card.Text>
              <Button variant="success" onClick={() => setShowModal(true)}>
                Beli Sekarang
              </Button>
              <Button variant="secondary" onClick={() => navigate(-1)}>
                  ← Kembali
                </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Pesanan Berhasil</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          🎉 Terima kasih sudah memesan <strong>{product.name}</strong>!
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Tutup
          </Button>
        </Modal.Footer>
      </Modal>
 
    </Container>

    
  );
}

export default App;
