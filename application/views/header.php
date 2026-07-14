<!DOCTYPE html>
<html lang="en" class="light-style layout-menu-fixed" dir="ltr" data-theme="theme-default" data-assets-path="../assets/" data-template="vertical-menu-template-free" style="background: #1f2e43;">

<head lang="en" class="light-style customizer-hide" dir="ltr" data-theme="theme-default" data-assets-path="../asset/" data-template="vertical-menu-template-free">

  <head>
    <meta HTTP-EQUIV="CACHE-CONTROL" CONTENT="NO-CACHE" />
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, minimum-scale=1.0, maximum-scale=1.0" />
    <meta name="description" content="" />
    <title><?php echo $Tial ?></title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;800&amp;display=swap" rel="stylesheet">
    <!-- <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&amp;display=swap" rel="stylesheet"> -->
    <!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.1/dist/css/bootstrap.min.css"> -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.1.3/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.2/css/all.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/1.10.21/css/jquery.dataTables.min.css">
    <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet">
    <!-- <link href="https://slater.app/10324/23333.css" rel="stylesheet"> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/vendor/fonts/boxicons.css') ?>" /> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/vendor/css/core.css" class="template-customizer-core-css') ?>" /> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/vendor/css/theme-default.css" class="template-customizer-theme-css') ?>" /> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/css/demo2.css') ?>" /> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/vendor/libs/perfect-scrollbar/perfect-scrollbar.css') ?>" /> -->
    <!-- <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-multiselect/0.9.13/css/bootstrap-multiselect.css" /> -->
    <!-- <link rel="stylesheet" href="<?php echo base_url('asset/vendor/css/pages/page-auth1.css') ?>" /> -->
    <!-- <script src="<?php echo base_url('asset/vendor/js/helpers.js') ?>"></script> -->
  </head>

<body style="overflow:hidden;">
  <div id="loader-wrapper">
    <div id="loader"></div>
    <div class="loader-section section-left"></div>
    <div class="loader-section section-right"></div>
  </div>
  <style>
    body {
      margin: 0;
      font-family: poppins;
      font-size: 1rem;
      font-weight: 100;
      line-height: 1.5;
      color: #212529;
      text-align: left;
      background-color: #fff;
    }

    table.dataTable tbody th,
    table.dataTable tbody td {
      padding: 13px 10px;
    }

    table.dataTable tbody tr {
      background-color: #15202e;
    }

    #loader-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 999;
      overflow: hidden;
    }

    .no-js #loader-wrapper {
      display: none;
    }

    #loader {
      display: block;
      position: relative;
      left: 50%;
      top: 50%;
      width: 150px;
      height: 150px;
      margin: -75px 0 0 -75px;
      border-radius: 50%;
      border: 3px solid transparent;
      border-top-color: #16a085;
      -webkit-animation: spin 1.7s linear infinite;
      animation: spin 1.7s linear infinite;
      z-index: 11;
    }

    #loader:before {
      content: "";
      position: absolute;
      top: 5px;
      left: 5px;
      right: 5px;
      bottom: 5px;
      border-radius: 50%;
      border: 3px solid transparent;
      border-top-color: #e74c3c;
      -webkit-animation: spin-reverse 0.6s linear infinite;
      animation: spin-reverse 0.6s linear infinite;
    }

    #loader:after {
      content: "";
      position: absolute;
      top: 15px;
      left: 15px;
      right: 15px;
      bottom: 15px;
      border-radius: 50%;
      border: 3px solid transparent;
      border-top-color: #f9c922;
      -webkit-animation: spin 1s linear infinite;
      animation: spin 1s linear infinite;
    }

    @-webkit-keyframes spin {
      0% {
        -webkit-transform: rotate(0deg);
      }

      100% {
        -webkit-transform: rotate(360deg);
      }
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }

      100% {
        transform: rotate(360deg);
      }
    }

    @-webkit-keyframes spin-reverse {
      0% {
        -webkit-transform: rotate(0deg);
      }

      100% {
        -webkit-transform: rotate(-360deg);
      }
    }

    @keyframes spin-reverse {
      0% {
        transform: rotate(0deg);
      }

      100% {
        transform: rotate(-360deg);
      }
    }

    #loader-wrapper .loader-section {
      position: fixed;
      top: 0;
      width: 51%;
      height: 100%;
      background: #1f2e43;
      z-index: 10;
    }

    #loader-wrapper .loader-section.section-left {
      left: 0;
    }

    #loader-wrapper .loader-section.section-right {
      right: 0;
    }

    /* Loaded styles */
    .loaded #loader-wrapper .loader-section.section-left {
      transform: translateX(-100%);
      transition: all 0.7s 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
    }

    .loaded #loader-wrapper .loader-section.section-right {
      transform: translateX(100%);
      transition: all 0.7s 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
    }

    .loaded #loader {
      opacity: 0;
      transition: all 0.3s ease-out;
    }

    .loaded #loader-wrapper {
      visibility: hidden;
      transform: translateY(-100%);
      transition: all 0.3s 1s ease-out;
    }

    

    i {
      margin-right: 10px;
    }

    /*----------bootstrap-navbar-css------------*/
    .navbar-logo {
      padding: 15px;
      color: #fff;
    }

    .navbar-mainbg {
      background-color: #1f2e43e6;
      padding: 0px;
    }

    #navbarSupportedContent {
      overflow: hidden;
      position: relative;
    }

    #navbarSupportedContent ul {
      padding: 6px 15px;
      margin: 0px;
    }

    #navbarSupportedContent ul li a i {
      margin-right: 10px;
    }

    #navbarSupportedContent li {
      list-style-type: none;
      float: left;
    }

    #navbarSupportedContent ul li a {
      color: rgba(255, 255, 255, 0.5);
      text-decoration: none;
      font-size: 15px;
      display: block;
      padding: 15px 10px;
      transition-duration: 0.6s;
      transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
      position: relative;
    }

    #navbarSupportedContent>ul>li.active>a {
      font-weight: 800;
    color: #35f3b4;
    background-color: #35f3b44d;
    transition: all 0.7s;
    border: 1px solid #35f3b445;
    border-radius: 5px;
    text-shadow: 0px 0px 8px #35f3b4;
    }

    #navbarSupportedContent a:not(:only-child):after {
      content: "\f105";
      position: absolute;
      right: 20px;
      top: 10px;
      font-size: 14px;
      font-family: "Font Awesome 5 Free";
      display: inline-block;
      padding-right: 3px;
      vertical-align: middle;
      font-weight: 900;
      transition: 0.5s;
    }

    #navbarSupportedContent .active>a:not(:only-child):after {
      transform: rotate(90deg);
    }

    .hori-selector {
      display: inline-block;
      position: absolute;
      height: 100%;
      top: 0px;
      left: 0px;
      transition-duration: 0.6s;
      transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
      background-color: #1f2e43;
      border-top-left-radius: 15px;
      border-top-right-radius: 15px;
      margin-top: 10px;
    }

    .hori-selector .right,
    .hori-selector .left {
      position: absolute;
      width: 25px;
      height: 25px;
      background-color: #1f2e43;
      bottom: 10px;
    }

    .hori-selector .right {
      right: -25px;
    }

    .hori-selector .left {
      left: -25px;
    }

    .hori-selector .right:before,
    .hori-selector .left:before {
      content: '';
      position: absolute;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      /* background-color: #17242f; */
    }

    .hori-selector .right:before {
      bottom: 0;
      right: -25px;
    }

    .hori-selector .left:before {
      bottom: 0;
      left: -25px;
    }


    @media(min-width: 992px) {
      .navbar-expand-custom {
        -ms-flex-flow: row nowrap;
        flex-flow: row nowrap;
        -ms-flex-pack: start;
        justify-content: flex-start;
      }

      .navbar-expand-custom .navbar-nav {
        -ms-flex-direction: row;
        flex-direction: row;
      }

      .navbar-expand-custom .navbar-toggler {
        display: none;
      }

      .navbar-expand-custom .navbar-collapse {
        display: -ms-flexbox !important;
        display: flex !important;
        -ms-flex-preferred-size: auto;
        flex-basis: auto;
      }
    }


    @media (max-width: 991px) {
      #navbarSupportedContent ul li a {
        padding: 12px 30px;
      }

      .hori-selector {
        margin-top: 0px;
        margin-left: 10px;
        border-radius: 0;
        border-top-left-radius: 25px;
        border-bottom-left-radius: 25px;
      }

      .hori-selector .left,
      .hori-selector .right {
        right: 10px;
      }

      .hori-selector .left {
        top: -25px;
        left: auto;
      }

      .hori-selector .right {
        bottom: -25px;
      }

      .hori-selector .left:before {
        left: -25px;
        top: -25px;
      }

      .hori-selector .right:before {
        bottom: -25px;
        left: -25px;
      }
    }

    .sm-circle-charts {
      display: flex;
      flex-flow: row wrap;
      justify-content: center;
    }

    .sm-circle-chart {
      text-align: center;
      margin: 1rem 0rem;
    }

    .sm-circle-chart__title {
      margin-bottom: 1rem;
      font-weight: 400;
      fill: #fff;
      color: #ffffff;
      font-size: 20px;
    }

    .sm-circle-chart__circle {
      animation: circle-chart-fill 2s reverse;
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-width: 3.9px;
    }

    .sm-circle-chart__background {
      stroke: #172233;
    }

    .sm-circle-chart__circle {
      stroke: #22ffcc;
      filter: drop-shadow(0 0px 1px #22ffcc);
    }

    .sm-circle-chart__percent {
      fill: #fff;
      font-weight: 900;
      font-size: 6px;
    }

    .sm-circle-chart__message {
      fill: #8290a7;
    }

    .sm-circle-chart__circle--negative {
      transform: rotate(-90deg) scale(1, -1);
    }

    .sm-circle-chart__info {
      animation: circle-chart-appear 2s forwards;
      opacity: 0;
      transform: translateY(0.3em);
    }

    @keyframes circle-chart-fill {
      to {
        stroke-dasharray: 0 100;
      }
    }

    @keyframes circle-chart-appear {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    svg {
      overflow: hidden;
      vertical-align: middle;
    }

    figure {
      position: relative;
      display: flex;
      align-self: center;
      justify-content: center;
      width: 285px;
      height: 165px;
      margin: 0;
      margin-left: 26%;
    }

    figure svg {
      position: absolute;
      left: 0;
      top: 0;
    }

    figure svg path {
      transition: all 1s;
    }

    figure .text {
      align-self: flex-end;
      text-align: center;
      z-index: 1;
    }

    figure .percent {
      font-size: 50px;
      font-weight: bold;
      display: block;
      color: #ffffff;
    }

    figure .symbol {
      font-size: 36px;
      margin-left: -8px;
    }

    figure .complete {
      font-size: 26px;
    }

    .progress {
      padding: 6px;
      background: rgba(0, 0, 0, 0.25);
      border-radius: 6px;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25), 0 1px rgba(255, 255, 255, 0.08);
    }

    .progress-bar {
      height: 18px;
      background-color: #ee303c;
      border-radius: 4px;
      transition: 0.4s linear;
      transition-property: width, background-color;
    }

    .progress-striped .progress-bar {
      background-color: #FCBC51;
      width: 100%;
      background-image: linear-gradient(45deg, #fca311 25%, transparent 25%, transparent 50%, #fca311 50%, #fca311 75%, transparent 75%, transparent);
      animation: progressAnimationStrike 6s;
    }

    @keyframes progressAnimationStrike {
      from {
        width: 0;
      }

      to {
        width: 100%;
      }
    }

    .progress2 {
      padding: 6px;
      border-radius: 30px;
      background: #172232;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25), 0 1px rgba(255, 255, 255, 0.08);
      /* position: relative; */
      /* overflow: hidden; */
    }

    .progress-bar2 {
      height: 24px;
      border-radius: 30px;
      /* position: absolute; */
      transition: width 0.5s ease-in-out;
      background-image: linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.05));
      transition: 0.4s linear;
      transition-property: width, background-color;
    }
    .progress-bar3 {
      margin-top: -1px;
      height: 25px;
      border-radius: 30px;
      position: absolute;
      transition: width 0.5s ease-in-out;
      transition-property: width, background-color;
}
    .progress-moved .progress-bar2 {
      /* width: 85%; */
      box-shadow: 0px 0px 5px 0px #36ffb7;
      background: linear-gradient(90deg, #00f0ff, #37ffb4);
      animation: progressAnimation 6s;
    }
    .progress-moved3 .progress-bar3 {
      /* width: 85%; */
      box-shadow: 0px 0px 5px 0px #36ffb7;
      background: linear-gradient(90deg, #00f0ff, #37ffb4);
      animation: progressAnimation 6s;
    }
    @keyframes progressAnimation {
      0% {
        width: 5%;
        background-color: #F9BCCA;
      }

      100% {
        width: 85%;
        background-color: #EF476F;
      }
    }

    @keyframes colorAnimation {
      0% {
        background-image: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #7DC8E8, #5856d6, #ff2d55);
      }

      20% {
        background-image: linear-gradient(to right, #5ac8fa, #007aff, #7DC8E8, #5856d6, #ff2d55, #4cd964);
      }

      40% {
        background-image: linear-gradient(to right, #007aff, #7DC8E8, #5856d6, #ff2d55, #4cd964, #5ac8fa);
      }

      60% {
        background-image: linear-gradient(to right, #7DC8E8, #5856d6, #ff2d55, #4cd964, #5ac8fa, #007aff);
      }

      100% {
        background-image: linear-gradient(to right, #5856d6, #ff2d55, #4cd964, #5ac8fa, #007aff, #7DC8E8);
      }
    }

    .switch input {
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      -ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=0)";
      filter: alpha(opacity=0);
      -moz-opacity: 0;
      opacity: 0;
      z-index: 100;
      position: absolute;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }

    .switch {
      width: 180px;
      height: 55px;
      position: relative;
      margin: 5px auto;
    }

    .switch label {
      display: block;
      width: 55%;
      height: 85%;
      position: relative;
      background: #172232;
      /* background: linear-gradient(#121823, #161d2b); */
      border-radius: 30px 30px 30px 30px;
      box-shadow: inset 0 3px 8px 1px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(0, 0, 0, 0.5), 0 1px 0 rgba(255, 255, 255, 0.2);
      -webkit-transition: all .5s ease;
      transition: all .5s ease;
    }

    .switch input~label i {
      display: block;
      height: 41px;
      width: 41px;
      position: absolute;
      left: 2px;
      top: 3px;
      z-index: 2;
      border-radius: inherit;
      background: #283446;
      background: linear-gradient(#0cffd1, #05ff85);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 0 8px rgba(0, 0, 0, 0.3), 0 12px 12px rgba(0, 0, 0, 0.4);
      -webkit-transition: all .5s ease;
      transition: all .5s ease;
    }

    .switch label+span {
      content: "";
      display: inline-block;
      position: absolute;
      right: 0px;
      top: 17px;
      width: 18px;
      height: 18px;
      border-radius: 10px;
      background: #283446;
      background: gradient-gradient(#36455b, #283446);
      box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.2), 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 10px rgba(185, 231, 253, 0), inset 0 0 8px rgba(0, 0, 0, 0.9), inset 0 -2px 5px rgba(0, 0, 0, 0.3), inset 0 -5px 5px rgba(0, 0, 0, 0.5);
      -webkit-transition: all .5s ease;
      transition: all .5s ease;
      z-index: 2;
    }

    /* Toggle */
    .switch input:checked~label+span {
      content: "";
      display: inline-block;
      position: absolute;
      width: 18px;
      height: 18px;
      border-radius: 10px;
      left: 111px;
      -webkit-transition: all .5s ease;
      transition: all .5s ease;
      z-index: 2;
      background: #0dff99;
      background: gradient-gradient(#ffffff, #77a1b9);
      box-shadow: 0px 0px 10px 0px #12ff9a;
    }

    .switch input:checked~label i {
      left: auto;
      left: 55%;
      box-shadow: 0px 0px 15px 0px #07ff99;
      -webkit-transition: all .5s ease;
      transition: all .5s ease;
    }

    .table {
      padding: 0px !important;
      border-spacing: 3px !important;
      border-collapse: unset !important;
    }

    .table .dropdown {
      display: inline-block;
    }

    .table td,
    .table th {
      vertical-align: middle;
      margin-bottom: 10px;
      border: none;
    }

    hr {
      margin-top: 0.3rem;
      margin-bottom: 0.3rem;
      border: 0;
      border-top: 1px solid rgb(255 255 255 / 43%);
    }

    table.dataTable.nowrap th,
    table.dataTable.nowrap td {
      text-align: center;
      white-space: nowrap;
    }

    .table thead tr,
    .table thead th {
      color: #00ff9b;
      border: none;
      font-size: 18px;
      letter-spacing: 1px;
      text-transform: uppercase;
      background: #00000000;
    }

    .table td {
      background: #ffffff14;
      color: #ffffff;
    }

    .col-3 {
      -ms-flex: 0 0 25%;
      flex: 0 0 25%;
      max-width: 25%;
    }

    .table td:first-child {
      border-top-left-radius: 5px;
      border-bottom-left-radius: 5px;
    }

    .table td:last-child {
      background: #e1e1e1;
      color: #000000;
      font-weight: 100;
      border-top-right-radius: 5px;
      border-bottom-right-radius: 5px;
    }

    .table th:first-child {
      border-top-left-radius: 5px;
      border-bottom-left-radius: 5px;
    }

    .table th:last-child {
      border-top-right-radius: 5px;
      border-bottom-right-radius: 5px;
    }

    .avatar {
      width: 2.75rem;
      height: 2.75rem;
      line-height: 3rem;
      border-radius: 50%;
      display: inline-block;
      background: transparent;
      position: relative;
      text-align: center;
      color: #868e96;
      font-weight: 700;
      vertical-align: bottom;
      font-size: 1rem;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }

    .avatar-sm {
      width: 2.5rem;
      height: 2.5rem;
      font-size: 0.83333rem;
      line-height: 1.5;
    }

    .avatar-img {
      width: 100%;
      height: 100%;
      -o-object-fit: cover;
      object-fit: cover;
    }

    .avatar-blue {
      background-color: #c8d9f1;
      color: #467fcf;
    }

    table.dataTable.dtr-inline.collapsed>tbody>tr[role="row"]>td:first-child:before,
    table.dataTable.dtr-inline.collapsed>tbody>tr[role="row"]>th:first-child:before {
      top: 28px;
      left: 14px;
      border: none;
      box-shadow: none;
    }

    table.dataTable.dtr-inline.collapsed>tbody>tr[role="row"]>td:first-child,
    table.dataTable.dtr-inline.collapsed>tbody>tr[role="row"]>th:first-child {
      padding-left: 48px;
    }

    table.dataTable>tbody>tr.child ul.dtr-details {
      width: 100%;
    }

    table.dataTable>tbody>tr.child span.dtr-title {
      min-width: 50%;
    }

    table.dataTable.dtr-inline.collapsed>tbody>tr>td.child,
    table.dataTable.dtr-inline.collapsed>tbody>tr>th.child,
    table.dataTable.dtr-inline.collapsed>tbody>tr>td.dataTables_empty {
      padding: 0.75rem 1rem 0.125rem;
    }

    div.dataTables_wrapper div.dataTables_length label,
    div.dataTables_wrapper div.dataTables_filter label {
      margin-bottom: 0;
    }

    @media (max-width: 767px) {
      div.dataTables_wrapper div.dataTables_paginate ul.pagination {
        -ms-flex-pack: center !important;
        justify-content: center !important;
        margin-top: 1rem;
      }
    }

    .btn-icon {
      background: #fff;
    }

    .btn-icon .bx {
      font-size: 20px;
    }

    .btn .bx {
      vertical-align: middle;
      font-size: 20px;
    }

    .dropdown-menu {
      padding: 0.25rem 0;
    }

    .dropdown-item {
      padding: 0.5rem 1rem;
    }

    .badge {
      padding: 0.5em 0.75em;
    }

    .badge-success-alt {
      background-color: #d7f2c2;
      color: #7bd235;
    }

    .table a {
      color: #212529;
    }

    .table a:hover,
    .table a:focus {
      text-decoration: none;
    }

    table.dataTable {
      margin-top: 2px !important;
    }

    .icon>.bx {
      display: block;
      min-width: 1.5em;
      min-height: 1.5em;
      text-align: center;
      font-size: 1.0625rem;
    }

    .btn {
      font-size: 0.9375rem;
      font-weight: 500;
      padding: 0.5rem 0.75rem;
    }

    .avatar-blue {
      background-color: #c8d9f1;
      color: #467fcf;
    }

    .avatar-pink {
      background-color: #fcd3e1;
      color: #f66d9b;
    }

    .clock {
      position: relative;
      font-size: 2rem;
      line-height: 1.375;
    }

    .py-4 {
      padding-top: 0.2rem !important;
      padding-bottom: 0.1rem !important;
    }

    .clock:before,
    .clock:after {
      position: absolute;
      top: 0;
      bottom: 0;
      content: ':';
      z-index: 2;
      line-height: 1.15;
      color: #fff;
    }

    .clock:before {
      left: 79px;
    }

    .clock:after {
      right: 79px;
    }

    .clock span {
      position: relative;
      display: inline-block;
      padding: 0px 13px;
      margin: 0 .06125em;
      z-index: 1;

      -webkit-transform: perspective(750);
      -moz-transform: perspective(750);
      -ms-transform: perspective(750);
      transform: perspective(750);

      -webkit-transform-style: preserve-3d;
      -moz-transform-style: preserve-3d;
      -ms-transform-style: preserve-3d;
      transform-style: preserve-3d;
    }

    .clock span:first-child {
      margin-left: 0;
    }

    .clock span:last-child {
      margin-right: 0;
    }

    .clock span:nth-child(2),
    .clock span:nth-child(4) {
      margin-right: .3em;
    }

    .clock span:nth-child(3),
    .clock span:nth-child(5) {
      margin-left: .3em;
    }

    .clock span:before,
    .clock span:after {
      position: absolute;
      left: 0;
      top: 0;
      right: 0;
      bottom: 0;
      color: #eee;
      text-shadow: 0 1px 0 #fff;
      background: #0e1927;
      border-radius: .125em;
      outline: 1px solid transparent;
      /* fix jagged edges in ff */

      -webkit-backface-visibility: hidden;
      -moz-backface-visibility: hidden;
      -ms-backface-visibility: hidden;
      backface-visibility: hidden;

      -webkit-transition: -webkit-transform .75s, opacity .75s;
      -moz-transition: -moz-transform .75s, opacity .75s;
      -ms-transition: -ms-transform .75s, opacity .75s;
      transition: transform .75s, opacity .75s;
    }

    .border {
      border: 1px solid #d4d4d4 !important;
    }

    .clock span:before {
      opacity: 1;
      z-index: 1;
      content: attr(data-old);
      padding: 0px 8px 0px;
      -webkit-transform-origin: 0 0;
      -moz-transform-origin: 0 0;
      -ms-transform-origin: 0 0;
      transform-origin: 0 0;

      -webkit-transform: translate3d(0, 0, 0) rotateX(0);
      -moz-transform: translate3d(0, 0, 0) rotateX(0);
      -ms-transform: translate3d(0, 0, 0) rotateX(0);
      transform: translate3d(0, 0, 0) rotateX(0);
    }

    .clock span:after {
      opacity: 0;
      z-index: 2;
      padding: 0px 8px 0px;
      content: attr(data-now);

      -webkit-transform-origin: 0 100%;
      -moz-transform-origin: 0 100%;
      -ms-transform-origin: 0 100%;
      transform-origin: 0 100%;

      -webkit-transform: translate3d(0, -102.5%, 0) rotateX(90deg);
      -moz-transform: translate3d(0, -102.5%, 0) rotateX(90deg);
      -ms-transform: translate3d(0, -102.5%, 0) rotateX(90deg);
      transform: translate3d(0, -102.5%, 0) rotateX(90deg);
    }

    .clock .flip:before {
      opacity: 0;
      -webkit-transform: translate3d(0, 102.5%, 0) rotateX(-90deg);
      -moz-transform: translate3d(0, 102.5%, 0) rotateX(-90deg);
      -ms-transform: translate3d(0, 102.5%, 0) rotateX(-90deg);
      transform: translate3d(0, 102.5%, 0) rotateX(-90deg);
    }

    .clock .flip:after {
      opacity: 1;
      -webkit-transform: translate3d(0, 0, 0) rotateX(0);
      -moz-transform: translate3d(0, 0, 0) rotateX(0);
      -ms-transform: translate3d(0, 0, 0) rotateX(0);
      transform: translate3d(0, 0, 0) rotateX(0);
    }
  </style>