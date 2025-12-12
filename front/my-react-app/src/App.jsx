import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Star,
  Search,
  Plus,
  Users,
  Filter,
  Clock
} from "lucide-react";

const EventsPlatform = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Vasaros džiazo festivalis",
      date: "2024-12-20",
      time: "19:00",
      location: "Rotušės aikštė",
      category: "Muzika",
      description: "Geriausių Lietuvos džiazo atlikėjų koncertas po atviru dangumi",
      attendees: 234,
      rating: 4.8,
      ratings: 45,
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Technologijų konferencija 2024",
      date: "2024-12-18",
      time: "10:00",
      location: "Konferencijų centras",
      category: "Technologijos",
      description: "Inovatyvios technologijos ir jų pritaikymas versle",
      attendees: 156,
      rating: 4.5,
      ratings: 32,
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Gatvės maisto festivalis",
      date: "2024-12-22",
      time: "12:00",
      location: "Lukiškių aikštė",
      category: "Maistas",
      description: "Įvairių virtuvių skoniai vienoje vietoje",
      attendees: 412,
      rating: 4.9,
      ratings: 87,
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=400&fit=crop"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Visi");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    category: "Muzika",
    description: "",
    image: ""
  });

  const categories = [
    "Visi",
    "Muzika",
    "Technologijos",
    "Maistas",
    "Sportas",
    "Menas",
    "Švietimas"
  ];

  const handleAddEvent = () => {
    if (
      !newEvent.title ||
      !newEvent.date ||
      !newEvent.time ||
      !newEvent.location ||
      !newEvent.description
    ) {
      alert("Prašome užpildyti visus laukus!");
      return;
    }

    const event = {
      id: events.length + 1,
      ...newEvent,
      attendees: 0,
      rating: 0,
      ratings: 0,
      image:
        newEvent.image ||
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800"
    };

    setEvents([...events, event]);
    setNewEvent({
      title: "",
      date: "",
      time: "",
      location: "",
      category: "Muzika",
      description: "",
      image: ""
    });
    setShowAddForm(false);
  };

  const handleRating = (eventId, rating) => {
    setEvents(
      events.map((event) => {
        if (event.id === eventId) {
          const newRatings = event.ratings + 1;
          const newRating =
            (event.rating * event.ratings + rating) / newRatings;

          return { ...event, rating: newRating, ratings: newRatings };
        }
        return event;
      })
    );
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "Visi" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-platform">
      {/* HEADER */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">
                <Calendar size={28} />
              </div>
              <div className="logo-text">
                <h1>Miesto Renginiai</h1>
                <p>Atrask ir dalinkis</p>
              </div>
            </div>

            <button
              className="add-button"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              <Plus className="plus-icon" />
              <span>Pridėti renginį</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="main-container">
        {/* ADD FORM */}
        {showAddForm && (
          <div className="add-form-card">
            <h2>Pridėti naują renginį</h2>

            <div className="form-content">
              <div className="form-grid">
                <input
                  className="form-input"
                  type="text"
                  placeholder="Pavadinimas"
                  value={newEvent.title}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, title: e.target.value })
                  }
                />

                <input
                  className="form-input"
                  type="date"
                  value={newEvent.date}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, date: e.target.value })
                  }
                />

                <input
                  className="form-input"
                  type="time"
                  value={newEvent.time}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, time: e.target.value })
                  }
                />

                <input
                  className="form-input"
                  type="text"
                  placeholder="Vieta"
                  value={newEvent.location}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, location: e.target.value })
                  }
                />

                <select
                  className="form-input"
                  value={newEvent.category}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, category: e.target.value })
                  }
                >
                  {categories
                    .filter((c) => c !== "Visi")
                    .map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                </select>

                <input
                  className="form-input"
                  placeholder="Nuotraukos URL"
                  value={newEvent.image}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, image: e.target.value })
                  }
                />
              </div>

              <textarea
                className="form-textarea"
                rows="3"
                placeholder="Aprašymas"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, description: e.target.value })
                }
              />

              <div className="form-buttons">
                <button className="submit-button" onClick={handleAddEvent}>
                  Publikuoti renginį
                </button>
                <button
                  className="cancel-button"
                  onClick={() => setShowAddForm(false)}
                >
                  Atšaukti
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SEARCH */}
        <div className="search-card">
          <div className="search-content">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Ieškoti renginių..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="category-filters">
              <Filter className="filter-icon" />

              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-button ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* EVENTS GRID */}
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-image-wrapper">
                <img src={event.image} alt="" className="event-image" />
                <div className="event-category-badge">{event.category}</div>
              </div>

              <div className="event-content">
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>

                <div className="event-details">
                  <div className="event-detail">
                    <Calendar className="detail-icon" />
                    {new Date(event.date).toLocaleDateString("lt-LT")} –{" "}
                    {event.time}
                  </div>

                  <div className="event-detail">
                    <MapPin className="detail-icon" />
                    {event.location}
                  </div>

                  <div className="event-detail">
                    <Users className="detail-icon" /> {event.attendees} dalyviai
                  </div>
                </div>

                <div className="event-rating-section">
                  <div className="rating-display">
                    <Star className="star-icon" />
                    <span className="rating-value">
                      {event.rating ? event.rating.toFixed(1) : "Nėra"}
                    </span>
                    <span className="rating-count">({event.ratings})</span>
                  </div>

                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        className="star-button"
                        onClick={() => handleRating(event.id, star)}
                      >
                        <Star
                          className={`star ${
                            star <= Math.round(event.rating) ? "filled" : ""
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="no-events">
            <Calendar className="no-events-icon" />
            <p>Renginių nerasta</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPlatform;
