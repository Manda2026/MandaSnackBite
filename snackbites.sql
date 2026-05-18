-- ============================================================
-- snackbites.sql
-- Import file ini melalui phpMyAdmin di InfinityFree
-- Nama database: sesuaikan dengan yang dibuat di panel InfinityFree
-- ============================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+07:00";

-- ─────────────────────────────────────────
-- Tabel: products
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `products` (
  `id`       INT(11)      NOT NULL AUTO_INCREMENT,
  `name`     VARCHAR(100) NOT NULL,
  `category` VARCHAR(50)  NOT NULL,
  `img`      TEXT,
  `badge`    VARCHAR(50)  DEFAULT NULL,
  `flavors`  LONGTEXT     DEFAULT NULL COMMENT 'JSON array of {name, price, stock}',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Data produk awal
INSERT INTO `products` (`name`, `category`, `img`, `badge`, `flavors`) VALUES
('Cupcake',       'Cupcake',  '',  'Best Seller', '[{"name":"Vanilla","price":10000,"stock":20},{"name":"Coklat","price":10000,"stock":20},{"name":"Red Velvet","price":12000,"stock":15}]'),
('Brownies Lumer','Brownies', '',  NULL,          '[{"name":"Original","price":20000,"stock":10},{"name":"Keju","price":22000,"stock":10}]'),
('Pudding',       'Pudding',  '',  'New',         '[{"name":"Mango Sweet","price":8000,"stock":25},{"name":"Melon Milky","price":8000,"stock":25},{"name":"Coklat","price":8000,"stock":20}]'),
('Pancake',       'Pancake',  '',  NULL,          '[{"name":"Choco Melt","price":15000,"stock":15},{"name":"Strawberry","price":15000,"stock":15}]'),
('Cookies',       'Cookies',  '',  NULL,          '[{"name":"Coklat","price":20000,"stock":12},{"name":"Vanilla","price":20000,"stock":12}]'),
('Donat',         'Donat',    '',  NULL,          '[{"name":"Glaze","price":15000,"stock":18},{"name":"Choco","price":15000,"stock":18}]');

-- ─────────────────────────────────────────
-- Tabel: orders
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `orders` (
  `id`         VARCHAR(20)  NOT NULL,
  `name`       VARCHAR(100) NOT NULL,
  `phone`      VARCHAR(20)  NOT NULL,
  `address`    TEXT         NOT NULL,
  `payment`    VARCHAR(30)  NOT NULL,
  `items`      LONGTEXT     NOT NULL COMMENT 'JSON array of cart items',
  `total`      DECIMAL(12,2) NOT NULL DEFAULT 0,
  `disc`       DECIMAL(12,2) NOT NULL DEFAULT 0,
  `note`       TEXT,
  `date`       VARCHAR(30)  DEFAULT NULL,
  `bukti_bayar` LONGTEXT    DEFAULT NULL COMMENT 'Base64 image bukti transfer',
  `paid`       TINYINT(1)   NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Data pesanan dari orders.json (opsional – hapus blok ini kalau tidak perlu)
INSERT INTO `orders` (`id`,`name`,`phone`,`address`,`payment`,`items`,`total`,`disc`,`note`,`date`,`paid`) VALUES
('SB-084963','Alfatih Wibowo','083817483232','Lamper Tengah III/605','DANA','[{"name":"Cupcake","flavor":"Vanilla","qty":1,"price":10000},{"name":"Cookies","flavor":"Coklat","qty":1,"price":20000}]',15000,15000,'yyy','6/5/2026, 20.11.24',0),
('SB-493455','Nagi','087654323469','Jl. Ini ini aja','QRIS','[{"name":"Cupcake","flavor":"Vanilla","qty":1,"price":10000},{"name":"Pudding","flavor":"Mango Sweet","qty":1,"price":8000}]',9000,9000,'','6/5/2026, 20.34.53',0),
('SB-158407','Nagi','087654323469','jl. apa aa','DANA','[{"name":"Cupcake","flavor":"Vanilla","qty":1,"price":10000},{"name":"Brownies Lumer","flavor":"Original","qty":1,"price":20000}]',15000,15000,'tidak ada','7/5/2026, 13.42.38',0),
('SB-744014','Nagi','087654323469','jl. apa aa','QRIS','[{"name":"Pudding","flavor":"Melon Milky","qty":2,"price":8000}]',8000,8000,'tidak ada','7/5/2026, 13.52.24',0),
('SB-540497','nanad','087654323469','Jl. ayo bisa','DANA','[{"name":"Pudding","flavor":"Mango Sweet","qty":1,"price":8000},{"name":"Pudding","flavor":"Melon Milky","qty":1,"price":8000}]',8000,8000,'kemas rapi','7/5/2026, 19.22.20',0),
('SB-786282','nanad','087654323469','jl. pandanaran','DANA','[{"name":"Pancake","flavor":"Choco Melt","qty":1,"price":15000}]',7500,7500,'','7/5/2026, 19.59.46',0),
('SB-509261','anin','087654323469','Tomoro coffe','DANA','[{"name":"Pancake","flavor":"Choco Melt","qty":1,"price":15000},{"name":"Brownies Lumer","flavor":"Original","qty":1,"price":20000}]',17500,17500,'','7/5/2026, 21.01.49',0),
('SB-372997','Nagi','8567890900','Jl. Ini ini aja','DANA','[{"name":"Pudding","flavor":"Mango Sweet","qty":1,"price":8000},{"name":"Pudding","flavor":"Melon Milky","qty":1,"price":8000}]',8000,8000,'rapi','8/5/2026, 12.32.52',0),
('SB-284526','nanad','8567890900','jl. apa adanya','DANA','[{"name":"Donat","flavor":"Glaze","qty":1,"price":15000}]',7500,7500,'','11/5/2026, 19.08.04',0),
('SB-559702','Nagi','087654323469','jl. pp','QRIS','[{"name":"Brownies Lumer","flavor":"Original","qty":1,"price":20000},{"name":"Donat","flavor":"Glaze","qty":1,"price":15000}]',17500,17500,'rapi','11/5/2026, 20.35.59',0);

-- ─────────────────────────────────────────
-- Tabel: testimonials
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id`         INT(11)      NOT NULL AUTO_INCREMENT,
  `name`       VARCHAR(100) NOT NULL,
  `stars`      TINYINT(1)   NOT NULL DEFAULT 5,
  `comment`    TEXT         NOT NULL,
  `approved`   TINYINT(1)   NOT NULL DEFAULT 0,
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
