-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 01-12-2025 a las 18:56:38
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `proyectoapi`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `imagenes_producto`
--

CREATE TABLE `imagenes_producto` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `ruta_img` varchar(255) NOT NULL,
  `tipo` enum('primera','segunda','tercera') NOT NULL,
  `orden` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `imagenes_producto`
--

INSERT INTO `imagenes_producto` (`id`, `producto_id`, `ruta_img`, `tipo`, `orden`) VALUES
(4, 20, '/assets/fotosproducto/frambuesa/frambuesa176461166013713.jpeg', 'primera', 0),
(5, 20, '/assets/fotosproducto/frambuesa/frambuesa176461166013818.jpeg', 'segunda', 1),
(6, 20, '/assets/fotosproducto/frambuesa/frambuesa176461166013941.jpeg', 'tercera', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `descripcion` varchar(255) NOT NULL,
  `precio` decimal(10,0) NOT NULL,
  `cantidad` int(5) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `cantidad`) VALUES
(1, 'Manzana Roja', 'Manzanas rojas frescas, variedad Fuji, dulces y crujientes', 4500, 50),
(2, 'Banano Maduro', 'Bananos orgánicos maduros, ideal para batidos y postres', 1800, 75),
(3, 'Naranja Valencia', 'Naranjas jugosas, ricas en vitamina C, para jugo o comer', 2200, 60),
(4, 'Fresas Frescas', 'Fresas rojas y dulces, cultivadas localmente', 4500, 30),
(5, 'Uvas Verdes', 'Uvas sin semillas, dulces y refrescantes', 3800, 25),
(6, 'Aguacate Hass', 'Aguacates maduros listos para consumir', 3200, 40),
(7, 'Tomate Roma', 'Tomates frescos para ensaladas y salsas', 2000, 55),
(8, 'Zanahoria Orgánica', 'Zanahorias frescas, ricas en vitamina A', 1500, 65),
(9, 'Brócoli Fresco', 'Brócoli verde oscuro, alto en nutrientes', 2800, 35),
(10, 'Espinacas Limpias', 'Espinacas orgánicas listas para consumir', 3000, 28),
(11, 'Limón Persa', 'Limones jugosos, ideales para aderezos y bebidas', 1200, 80),
(12, 'Papa Criolla', 'Papas amarillas, perfectas para cocinar', 1800, 70),
(13, 'Cebolla Cabezona', 'Cebollas blancas grandes para cocinar', 1600, 45),
(16, 'Mango Tommy Maduro', 'Mangos maduros y dulces, perfectos para jugos y postres', 5000, 40),
(20, 'frambuesa', 'Dulces', 8550, 25);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombres` varchar(150) NOT NULL,
  `nombreusuario` varchar(60) NOT NULL,
  `password` varchar(255) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `rol` varchar(20) NOT NULL,
  `ruta_foto` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombres`, `nombreusuario`, `password`, `correo`, `telefono`, `rol`, `ruta_foto`) VALUES
(1, 'Fredy Rojas', 'ferojash', '$2b$10$TNi7Sdou0KWAljSJQGexy.6i6PbUZkPybyqat.8I8vIRWYVDIuyqu', 'ferojash@gmail.com', '3112174717', 'Administrador', '');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `imagenes_producto`
--
ALTER TABLE `imagenes_producto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `imagenes_producto`
--
ALTER TABLE `imagenes_producto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `imagenes_producto`
--
ALTER TABLE `imagenes_producto`
  ADD CONSTRAINT `imagenes_producto_ibfk_1` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
