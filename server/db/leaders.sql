DROP TABLE IF EXISTS country_leaders;

CREATE TABLE country_leaders (
    info_id INT GENERATED ALWAYS AS IDENTITY,
    country_id INT NOT NULL,
    leader_name VARCHAR(100) NOT NULL,
    country_age INT NOT NULL,
    PRIMARY KEY(info_id),
    FOREIGN KEY (country_id) REFERENCES country(country_id) ON DELETE CASCADE
);

INSERT INTO country_leaders (country_id, leader_name, country_age)
VALUES
  (1, 'Luiz Inácio Lula da Silva', 203),      -- Brazil (1822)
  (2, 'Andrés Manuel López Obrador', 213),    -- Mexico (1812)
  (3, 'Joe Biden', 249),                      -- USA (1776)
  (4, 'Narendra Modi', 77),                   -- India (1947)
  (5, 'Xi Jinping', 76),                      -- China (1949)
  (6, 'Vladimir Putin', 33),                  -- Russia (1991)
  (7, 'Fumio Kishida', 2683),                  -- Japan (660 BC legend; modern 1947)
  (8, 'Cyril Ramaphosa', 30),                  -- South Africa (1994)
  (9, 'Anthony Albanese', 123);                -- Australia (1901)