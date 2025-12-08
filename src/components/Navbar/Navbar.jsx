import React from "react";
import styled from "styled-components";
import { FaDollarSign } from 'react-icons/fa';


// 1. Container Utama (Bar Biru)
const NavbarContainer = styled.div`
  background-color: #1890FF; /* Warna biru mirip gambar */
  padding: 1.2rem;
  color: white;
  display: flex;
  justify-content: center; /* Membuat konten rata tengah secara horizontal */
  align-items: center;     /* Membuat konten rata tengah secara vertikal */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); /* Sedikit bayangan di bawah */
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
`;

// 2. Bungkus Judul dan Ikon
const BrandWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px; /* Jarak antara ikon dan teks */
`;

// 3. Styling untuk Ikon (Emoji atau SVG)
const Icon = styled.span`
  font-size: 1.8rem;
`;

// 4. Styling untuk Judul Teks
const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  text-transform: uppercase; /* Agar huruf kapital semua seperti di gambar */
  letter-spacing: 1px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Navbar = () => {
  return (
    <NavbarContainer>
      <BrandWrapper>
        {/* Menggunakan Emoji kantong uang agar mirip gambar. 
            Bisa juga diganti dengan react-icons <FaMoneyBag /> */}
        <Icon>
          <FaDollarSign color={"yellow"} />
        </Icon> 
        <Title>Budget Tracker</Title>
      </BrandWrapper>
    </NavbarContainer>
  );
};

export default Navbar;