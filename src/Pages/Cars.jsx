
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Cars({ onRentClick }) {
    const [cars, setCars] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadCars = async () => {
            try {
                const [carsResponse, bookingsResponse] = await Promise.all([
                    fetch("/api/cars"),
                    fetch("/api/bookings")
                ]);

                if (!carsResponse.ok || !bookingsResponse.ok) {
                    throw new Error("Failed to load cars or bookings.");
                }

                const allCars = await carsResponse.json();
                const bookings = await bookingsResponse.json();

                // Today's date at UTC midnight
                const today = new Date();
                today.setUTCHours(0, 0, 0, 0);

                // Hide cars that have a booking which has not ended yet
                const unavailableCarIds = bookings
                    .filter((booking) => {
                        const returnDate = new Date(booking.returnDate);

                        return (
                            booking.status !== "Cancelled" &&
                            returnDate >= today
                        );
                    })
                    .map((booking) => Number(booking.carId));

                const availableCars = allCars.filter(
                    (car) => !unavailableCarIds.includes(Number(car.id))
                );

                setCars(availableCars);
                setLoading(false);

            } catch (err) {
                setError("Unable to load available cars from backend.");
                setLoading(false);
            }
        };

        loadCars();
    }, []);

    const filteredCars = cars.filter((car) => {
        const matchesSearch = car.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" ||
            car.type.toLowerCase().includes(category.toLowerCase());

        return matchesSearch && matchesCategory;
    });

    return (
        <section id="cars" className="cars-section">
            <h2>Our Vehicle Fleet ({filteredCars.length} Available)</h2>

            <div className="filter-section">
                <input
                    type="text"
                    placeholder="Search car by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Cars</option>
                    <option value="Luxury">Luxury</option>
                    <option value="SUV">SUV</option>
                    <option value="Jeep">Jeep</option>
                </select>
            </div>

            {loading && <p>Loading cars...</p>}
            {error && <p>{error}</p>}

            <div className="cars-grid">
                {filteredCars.map((car) => (
                    <div key={car.id} className="car-card">
                        <span className="car-type-badge">{car.type}</span>

                        <img src={car.image} alt={car.title} />

                        <h3>{car.title}</h3>

                        <p className="car-desc">{car.description}</p>

                        <div className="car-specs">
                            {car.specs.map((spec, index) => (
                                <span key={index}>{spec}</span>
                            ))}
                        </div>

                        <div className="card-footer">
                            <p className="price">{car.price}</p>

                            <Link
                                to={`/cars/${car.id}`}
                                className="btn-details"
                            >
                                View Details
                            </Link>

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

            {!loading && !error && filteredCars.length === 0 && (
                <p>No available cars found. Try another search.</p>
            )}
        </section>
    );
}

export default Cars;