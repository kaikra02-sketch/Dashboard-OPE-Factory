-- phpMyAdmin SQL Dump
-- version 4.9.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Apr 08, 2020 at 09:06 AM
-- Server version: 8.0.17
-- PHP Version: 7.3.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tbkkfa01_dev`
--

-- --------------------------------------------------------

--
-- Table structure for table `sys_department`
--

CREATE TABLE `sys_department` (
  `dep_id` int(10) NOT NULL,
  `dep_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sec_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `enable` int(2) NOT NULL,
  `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `update_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `update_by` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sys_department`
--

INSERT INTO `sys_department` (`dep_id`, `dep_name`, `sec_name`, `enable`, `created_date`, `created_by`, `update_date`, `update_by`) VALUES
(1, 'K1MA00', 'K1PD01', 1, '2020-04-07 09:52:46', '01690', '2020-04-07 09:52:46', '01690'),
(2, 'K1MP00', 'K1PD02', 1, '2020-04-08 04:04:57', '01690', '2020-04-08 04:04:57', '01690'),
(3, 'K1MA00', 'K1PD03', 1, '2020-04-08 04:06:45', '01690', '2020-04-08 04:06:45', '01690'),
(4, 'K1MA00', 'K1PD04', 1, '2020-04-08 04:06:45', '01690', '2020-04-08 04:06:45', '01690'),
(5, 'K1MD00', 'K1PD05', 1, '2020-04-08 04:07:33', '01690', '2020-04-08 04:07:33', '01690\r\n'),
(6, 'K1PL00', 'K1PC00', 1, '2020-04-07 09:54:12', '01690', '2020-04-07 09:54:12', '01690\r\n'),
(7, 'K2PD00', 'K2PD06', 1, '2020-04-07 09:52:46', '01690', '2020-04-07 09:52:46', '01690');

-- --------------------------------------------------------

--
-- Table structure for table `sys_users`
--

CREATE TABLE `sys_users` (
  `su_id` int(10) NOT NULL,
  `emp_id` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstname` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastname` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gender` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(90) COLLATE utf8mb4_unicode_ci NOT NULL,
  `enable` int(2) NOT NULL,
  `date_created` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `date_updated` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `del_fllg` int(2) NOT NULL,
  `date_deleted` timestamp NOT NULL,
  `dep_id` int(6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sys_users`
--

INSERT INTO `sys_users` (`su_id`, `emp_id`, `firstname`, `lastname`, `gender`, `email`, `enable`, `date_created`, `date_updated`, `del_fllg`, `date_deleted`, `dep_id`) VALUES
(1, 'SD399', 'siwat', 'yodsamang', 'female', 'non@hotmail.co.th', 1, '2020-04-02 17:00:00', '2020-04-21 21:00:00', 0, '2020-04-08 03:29:53', 5),
(2, 'SD400', 'suphchok', 'wajakum', 'male', 'msuphako@hotmail.com', 1, '2020-04-05 19:05:03', '0000-00-00 00:00:00', 0, '2020-04-08 06:06:00', 4),
(3, 'SD398', 'adis', 'l', 'male', 'nongpavcd@hotmail.com', 0, '2020-04-05 22:13:19', '0000-00-00 00:00:00', 1, '2020-04-08 06:05:58', 3),
(14, 'aa1111', 'aaa', 'aaa', 'male', 'admin@argon.com', 0, '2020-04-08 04:54:11', '2020-04-08 04:54:11', 1, '2020-04-08 06:05:57', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `sys_department`
--
ALTER TABLE `sys_department`
  ADD PRIMARY KEY (`dep_id`);

--
-- Indexes for table `sys_users`
--
ALTER TABLE `sys_users`
  ADD PRIMARY KEY (`su_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `sys_users`
--
ALTER TABLE `sys_users`
  MODIFY `su_id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
