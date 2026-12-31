import { Form } from "react-bootstrap";

export const EventLocation = ({ isOnline, locationName, onChange }) => {
  const encodedLocation = locationName ? encodeURIComponent(locationName) : "";

  const handleModeChange = (onlineValue) => {
    onChange({
      target: {
        name: "online",
        value: onlineValue,
      },
    });
  };

  return (
    <Form.Group className="mb-3">
      <Form.Label>Event Location</Form.Label>
      <div className="mb-2 d-flex gap-3">
        <Form.Check
          inline
          type="radio"
          id="event-location-online"
          name="event-location-mode"
          label="Online"
          checked={isOnline}
          onChange={() => handleModeChange(true)}
        />
        <Form.Check
          inline
          type="radio"
          id="event-location-in-person"
          name="event-location-mode"
          label="In-person"
          checked={!isOnline}
          onChange={() => handleModeChange(false)}
        />
      </div>

      {!isOnline && (
        <>
          <Form.Control
            required
            name="location-name"
            type="text"
            placeholder="Enter venue address or city"
            value={locationName || ""}
            onChange={onChange}
            className="mb-2"
          />
          {encodedLocation && (
            <div>
              <div className="ratio ratio-16x9 border rounded overflow-hidden">
                <iframe
                  title={`Map preview for ${locationName}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=&marker=&query=${encodedLocation}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ border: 0 }}
                />
              </div>
              <Form.Text className="text-muted">
                <a
                  href={`https://www.openstreetmap.org/search?query=${encodedLocation}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open location on OpenStreetMap
                </a>
              </Form.Text>
            </div>
          )}
        </>
      )}
    </Form.Group>
  );
};
