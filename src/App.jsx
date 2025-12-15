import React, { useState } from 'react';
import './App.css';

import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';

function App() {
    const currentUser = {
        name: "Admin",
        avatar: "/vite.svg"
    };

    const [users] = useState([
        {
            id: 1,
            name: "Ahmad Rizki",
            email: "ahmad@example.com",
            role: "Admin",
            avatar: "/vite.svg",
            isActive: true
        },
        {
            id: 2,
            name: "Budi Santoso",
            email: "budi@example.com",
            role: "User",
            avatar: "/vite.svg",
            isActive: false
        },
        {
            id: 3,
            name: "Siti Aminah",
            email: "siti@example.com",
            role: "Moderator",
            avatar: "/vite.svg",
            isActive: true
        }
    ]);

    const [products] = useState([
        {
            id: 1,
            name: "Laptop ASUS Vivobook",
            price: 8500000,
            category: "Electronics",
            image: "/laptop.jpg",
            stock: 5
        },
        {
            id: 2,
            name: "Smartphone Samsung A54",
            price: 6499000,
            category: "Electronics",
            image: "/phone.jpg",
            stock: 0
        },
        {
            id: 3,
            name: "Buku Pemrograman React",
            price: 150000,
            category: "Books",
            image: "/book.jpg",
            stock: 12
        },
        {
            id: 4,
            name: "Mouse Wireless Logitech",
            price: 350000,
            category: "Accessories",
            image: "/mouse.jpg",
            stock: 8
        }
    ]);

    const handleEditUser = (userId) => {
        console.log(`Edit user with ID: ${userId}`);
    };

    const handleDeleteUser = (userId) => {
        console.log(`Delete user with ID: ${userId}`);
    };

    const handleAddToCart = (product) => {
        console.log(`Add to cart: ${product.name}`);
        alert(`Berhasil menambahkan ${product.name} ke keranjang!`);
    };

    return (
        <div className="App">
            <Header 
                title="Demo Komponen React"
                subtitle="Pembelajaran Props dan Component"
                user={currentUser}
            />

            <main className="app-main">
                <section>
                    <div className="section-header">
                        <h2>Manajemen Pengguna ({users.length} users)</h2>
                        <Button variant="success">Tambah User</Button>
                    </div>

                    <div className="users-grid">
                        {users.map(user => (
                            <UserCard 
                                key={user.id}
                                user={user}
                                onEdit={handleEditUser}
                                onDelete={handleDeleteUser}
                            />
                        ))}
                    </div>
                </section>

                <section>
                    <div className="section-header">
                        <h2>Katalog Produk</h2>
                        <Button>Lihat Semua</Button>
                    </div>

                    <ProductList 
                        products={products}
                        onAddToCart={handleAddToCart}
                    />
                </section>
            </main>
        </div>
    );
}

export default App;