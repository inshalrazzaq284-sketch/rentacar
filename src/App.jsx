
import { useState, useRef, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import About from "./Pages/About";
import Cars from "./Pages/Cars";
import CarDetails from "./Pages/CarDetails";
import Login from "./Pages/Login";
import Contact from "./Pages/Contact";
import "./App.css";

const carsData = [
    {
        id: 1,
        title: "2027 Mercedes S-Class",
        type: "Luxury Sedan",
        image: "https://cgmood.com/storage/previews/06-2026/282581/282581-959066.jpg",
        description: "Ultra-smooth executive drive with luxury massage seats and advanced AI controls.",
        specs: ["Automatic", "5 Seats", "Hybrid"],
        price: "€120 / day"
    },
    {
        id: 2,
        title: "Mercedes-AMG G63 BRABUS",
        type: "Heavy SUV / Jeep",
        image: "https://www.goodwood.com/globalassets/.road--racing/road/news/2023/02-feb/brabus-g/brabus-g800-4x4-studio---klein-34-1170x780.jpg?rxy=0.5,0.5",
        description: "Powerful Twin-Turbo V8 luxury off-roader with custom leather interior.",
        specs: ["Automatic", "5 Seats", "Petrol"],
        price: "€350 / day"
    },
    {
        id: 3,
        title: "Rolls Royce Cullinan",
        type: "Ultra Luxury SUV",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuBz5crKhrJDwC4ybW0wG_fvu1bYgMcJ4_OjSJ_yjegg&s=10",
        description: "Unmatched ride comfort with starlight ceiling and powerful V12 engine.",
        specs: ["Automatic", "4 Seats", "Petrol"],
        price: "€260 / day"
    },
    {
        id: 4,
        title: "Range Rover Autobiography",
        type: "Premium Off-Road SUV",
        image: "https://images.carexpert.com.au/resize/1400/-/vehicles/source-j/o/m/jomfk5aa20211027.jpg",
        description: "Iconic luxury SUV built for extreme comfort, all-terrain adventures, and prestige.",
        specs: ["Automatic", "5 Seats", "Diesel"],
        price: "€290 / day"
    },
    {
        id: 5,
        title: "Jeep Wrangler Rubicon",
        type: "4x4 Heavy Jeep",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjJGLLsdsRWetPTTCcEw9xTH8gN3oTmy_SYT_0YRu9Eg&s=10",
        description: "Ultimate rugged 4x4 Jeep engineered for severe off-road trails and open-air driving.",
        specs: ["Automatic", "4 Seats", "Petrol"],
        price: "€180 / day"
    },
    {
        id: 6,
        title: "Porsche Cayenne GTS",
        type: "Sport Performance SUV",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3XwjU5RFiPIEr6KxF0KkHPb2dDd4kbxeQxB0d2SGLVg&s=10",
        description: "High-performance sports crossover offering sharp handling and twin-turbo speed.",
        specs: ["Automatic", "5 Seats", "Hybrid"],
        price: "€230 / day"
    }
];

function Home({ onRentClick }) {
    return (
        <div className="app-container">

            {/* HERO SECTION */}
            <section id="home" className="hero-section">
                <div className="hero-content">
                    <h1>
                        Find Your Perfect Car<br />
                        for Every Journey
                    </h1>

                    <p>
                        Choose your perfect car or SUV and enjoy an easy,
                        luxury, and comfortable rental experience.
                    </p>

                    <Link to="/cars" className="btn-browse">
                        Browse Fleet
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src="https://thumbs.dreamstime.com/b/blue-sedan-car-front-three-quarter-view-isolated-transparent-background-automobile-vehicle-shiny-shown-428558764.jpg"
                        alt="Blue Sports Car"
                    />
                </div>
            </section>

            {/* VEHICLE FLEET */}
            <section id="cars" className="cars-section">
                <h2>Our Vehicle Fleet ({carsData.length} Available)</h2>

                <div className="cars-grid">
                    {carsData.map((car) => (
                        <div key={car.id} className="car-card">

                            <span className="car-type-badge">
                                {car.type}
                            </span>

                            <img src={car.image} alt={car.title} />

                            <h3>{car.title}</h3>

                            <p className="car-desc">
                                {car.description}
                            </p>

                            <div className="car-specs">
                                {car.specs.map((spec, i) => (
                                    <span key={i}>{spec}</span>
                                ))}
                            </div>

                            <div className="card-footer">
                                <p className="price">{car.price}</p>

                                <button
                                    className="btn-book"
                                    onClick={() => onRentClick(car)}
                                >
                                    Rent Now
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            </section>

            {/* ABOUT US SECTION */}
            <About />

            {/* FOOTER */}
            <footer className="footer">
                <p>
                    &copy; 2026 Rent n Drive.
                    Student Rental Project.
                </p>
            </footer>

        </div>
    );
}

export default function App() {

    const [loggedInUser, setLoggedInUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("loggedInUser")) || null;
        } catch {
            return null;
        }
    });

    const [selectedCar, setSelectedCar] = useState(null);
    const [customerName, setCustomerName] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [bookingMessage, setBookingMessage] = useState("");
    const [isError, setIsError] = useState(false);

    const bookingFormRef = useRef(null);

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        setLoggedInUser(null);
    };

    const handleRentClick = (car) => {
        setSelectedCar(car);
        setCustomerName("");
        setCustomerEmail("");
        setPickupDate("");
        setReturnDate("");
        setBookingMessage("");
        setIsError(false);
    };

    useEffect(() => {
        if (bookingMessage) {
            const timer = setTimeout(() => setBookingMessage(""), 5000);
            return () => clearTimeout(timer);
        }
    }, [bookingMessage]);

    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        if (new Date(returnDate) <= new Date(pickupDate)) {
            setIsError(true);
            setBookingMessage("Return date must be after pickup date.");
            return;
        }

        try {
            const response = await fetch("/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    carId: selectedCar.id,
                    carName: selectedCar.title,
                    customerName,
                    customerEmail,
                    pickupDate,
                    returnDate
                })
            });

            const responseText = await response.text();

            let data = {};

            try {
                data = responseText ? JSON.parse(responseText) : {};
            } catch {
                data = { message: responseText };
            }

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    `Booking failed (Server status: ${response.status}).`
                );
            }

            setIsError(false);

            setBookingMessage(
                data.message || `Booking confirmed for ${selectedCar.title}!`
            );

            setSelectedCar(null);
            setCustomerName("");
            setCustomerEmail("");
            setPickupDate("");
            setReturnDate("");

        } catch (error) {
            setIsError(true);

            setBookingMessage(
                error.message || "Unable to create booking."
            );
        }
    };

    const closeModal = () => {
        setSelectedCar(null);
        setBookingMessage("");
        setIsError(false);
    };

    return (
        <>
            {/* NAVBAR */}
            <header className="header">

                <div className="logo">
                    <Link to="/">Rent n Drive</Link>
                </div>

                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/cars">Cars & Jeeps</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <div className="auth-buttons">
                    {loggedInUser ? (
                        <button
                            type="button"
                            className="btn-login"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="btn-login">
                                Login
                            </Link>

                            <Link to="/login" className="btn-signup">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

            </header>

            {/* PAGE ROUTES */}
            <Routes>
                <Route
                    path="/"
                    element={<Home onRentClick={handleRentClick} />}
                />

                <Route path="/about" element={<About />} />

                <Route
                    path="/cars"
                    element={<Cars onRentClick={handleRentClick} />}
                />

                <Route path="/cars/:id" element={<CarDetails />} />

                <Route
                    path="/login"
                    element={
                        <Login
                            onLoginSuccess={(user) => {
                                localStorage.setItem(
                                    "loggedInUser",
                                    JSON.stringify(user)
                                );
                                setLoggedInUser(user);
                            }}
                        />
                    }
                />

                <Route path="/contact" element={<Contact />} />
            </Routes>

            {/* BOOKING MODAL */}
            {selectedCar && (
                <div
                    className="booking-modal-overlay"
                    onClick={closeModal}
                >
                    <form
                        ref={bookingFormRef}
                        className="booking-form-card"
                        onSubmit={handleBookingSubmit}
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="modal-close-btn"
                            onClick={closeModal}
                            aria-label="Close booking form"
                        >
                            &times;
                        </button>

                        <div className="booking-car-summary">

                            {selectedCar.image && (
                                <img
                                    src={selectedCar.image}
                                    alt={selectedCar.title}
                                    className="booking-car-thumb"
                                />
                            )}

                            <div>
                                <span className="booking-badge">
                                    Reserve Vehicle
                                </span>

                                <h2>{selectedCar.title}</h2>

                                <p className="booking-price">
                                    {selectedCar.price}
                                </p>
                            </div>

                        </div>

                        {bookingMessage && (
                            <div
                                className={`booking-alert ${
                                    isError ? "error" : "success"
                                }`}
                            >
                                {bookingMessage}
                            </div>
                        )}

                        <div className="booking-grid">

                            <div className="form-group">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    placeholder="e.g. Inshal Razzaq"
                                    value={customerName}
                                    onChange={(e) =>
                                        setCustomerName(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    placeholder="e.g. name@example.com"
                                    value={customerEmail}
                                    onChange={(e) =>
                                        setCustomerEmail(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Pickup Date</label>

                                <input
                                    type="date"
                                    value={pickupDate}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={(e) =>
                                        setPickupDate(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Return Date</label>

                                <input
                                    type="date"
                                    value={returnDate}
                                    min={
                                        pickupDate ||
                                        new Date().toISOString().split("T")[0]
                                    }
                                    onChange={(e) =>
                                        setReturnDate(e.target.value)
                                    }
                                    required
                                />
                            </div>

                        </div>

                        <div className="booking-actions">

                            <button
                                type="button"
                                className="btn-cancel-booking"
                                onClick={closeModal}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn-confirm-booking"
                            >
                                Confirm Booking
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* BOOKING NOTIFICATION */}
            {!selectedCar && bookingMessage && (
                <div
                    className={`booking-toast ${
                        isError ? "error" : "success"
                    }`}
                >
                    {bookingMessage}
                </div>
            )}

        </>
    );
}
