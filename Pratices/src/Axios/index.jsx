import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AxiosProfessionalCards = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.log(error);
      })
  }, []);

  return (
    <>
      <div style={styles.pageContainer}>
        <h1 style={styles.pageTitle}>Professional Product Showcase</h1>

        {/* Grid container OUTSIDE map */}
        <div style={styles.gridContainer}>
          {products.map(product => (
            <div style={styles.card} key={product.id}>
              <div style={styles.imageWrapper}>
                <img src={product.image} alt={product.title} style={styles.image} />
              </div>

              <div style={styles.contentWrapper}>
                <h2 style={styles.title}>{product.title}</h2>
                <p style={styles.price}>${product.price}</p>
                <p style={styles.description}>{product.description}</p>

                <button style={styles.button}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

const styles = {
  pageContainer: {
    fontFamily: "Arial",
    backgroundColor: "#f4f7f6",
    padding: "40px 20px",
    minHeight: "100vh",
  },

  pageTitle: {
    textAlign: "center",
    marginBottom: "40px",
    color: "black"
  },

  gridContainer: {
    display: "flex",
    flexWrap: "wrap",      // important
    justifyContent: "center",
    gap: "20px"
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    width: "300px",
    overflow: "hidden",
  },

  imageWrapper: {
    height: "240px",
    padding: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderBottom: "1px solid #eee",
  },

  image: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",
  },

  contentWrapper: {
    padding: "20px",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
  },

  price: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#e63946",
  },

  description: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "15px",
  },

  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default AxiosProfessionalCards;