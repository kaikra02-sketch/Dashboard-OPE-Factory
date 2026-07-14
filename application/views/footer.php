<script>
    setTimeout(() => {
        location.reload();
    }, 300000); 
    document.body.style.zoom = "61%";
    const base_url = (url = '') => {
        return `<?= base_url() ?>${url}`;
    }
    setTimeout(function() {
        $('body').addClass('loaded');
    }, 5000);
    var Clock = (function() {
        var exports = function(element) {
            this._element = element;
            var html = '';
            for (var i = 0; i < 6; i++) {
                html += '<span>&nbsp;</span>';
            }
            this._element.innerHTML = html;
            this._slots = this._element.getElementsByTagName('span');
            this._tick();
        };
        exports.prototype = {
            _tick: function() {
                var time = new Date();
                this._update(this._pad(time.getHours()) + this._pad(time.getMinutes()) + this._pad(time.getSeconds()));
                var self = this;
                setTimeout(function() {
                    self._tick();
                }, 1000);
            },
            _pad: function(value) {
                return ('0' + value).slice(-2);
            },

            _update: function(timeString) {

                var i = 0,
                    l = this._slots.length,
                    value, slot, now;
                for (; i < l; i++) {

                    value = timeString.charAt(i);
                    slot = this._slots[i];
                    now = slot.dataset.now;

                    if (!now) {
                        slot.dataset.now = value;
                        slot.dataset.old = value;
                        continue;
                    }

                    if (now !== value) {
                        this._flip(slot, value);
                    }
                }
            },

            _flip: function(slot, value) {

                // setup new state
                slot.classList.remove('flip');
                slot.dataset.old = slot.dataset.now;
                slot.dataset.now = value;

                // force dom reflow
                slot.offsetLeft;

                // start flippin
                slot.classList.add('flip');

            }

        };
        return exports;
    }());
    var i = 0,
        clocks = document.querySelectorAll('.clock'),
        l = clocks.length;
    for (; i < l; i++) {
        new Clock(clocks[i]);
    }
    // ---------Responsive-navbar-active-animation-----------
    function test() {
        var tabsNewAnim = $('#navbarSupportedContent');
        var selectorNewAnim = $('#navbarSupportedContent').find('li').length;
        var activeItemNewAnim = tabsNewAnim.find('.active');
        var activeWidthNewAnimHeight = activeItemNewAnim.innerHeight();
        var activeWidthNewAnimWidth = activeItemNewAnim.innerWidth();
        var itemPosNewAnimTop = activeItemNewAnim.position();
        var itemPosNewAnimLeft = activeItemNewAnim.position();
        $(".hori-selector").css({
            "top": itemPosNewAnimTop.top + "px",
            "left": itemPosNewAnimLeft.left + "px",
            "height": activeWidthNewAnimHeight + "px",
            "width": activeWidthNewAnimWidth + "px"
        });
        $("#navbarSupportedContent").on("click", "li", function(e) {
            $('#navbarSupportedContent ul li').removeClass("active");
            $(this).addClass('active');
            var activeWidthNewAnimHeight = $(this).innerHeight();
            var activeWidthNewAnimWidth = $(this).innerWidth();
            var itemPosNewAnimTop = $(this).position();
            var itemPosNewAnimLeft = $(this).position();
            $(".hori-selector").css({
                "top": itemPosNewAnimTop.top + "px",
                "left": itemPosNewAnimLeft.left + "px",
                "height": activeWidthNewAnimHeight + "px",
                "width": activeWidthNewAnimWidth + "px"
            });
        });
    }
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(test, 0);
    });

    window.addEventListener('resize', function() {
        setTimeout(test, 500);
    });

    document.querySelector('.navbar-toggler').addEventListener('click', function() {
        document.querySelector('.navbar-collapse').classList.toggle('show');
        setTimeout(test, 0);
    });
    // --------------add active class-on another-page move----------
    document.addEventListener('DOMContentLoaded', function() {
        // รับเส้นทางปัจจุบันและค้นหาลิงก์เป้าหมาย
        var path = window.location.pathname.split("/").pop();

        // กรณีที่เส้นทางว่างเปล่า (หน้าแรก)
        if (path === '') {
            path = 'index.html';
        }

        // ค้นหาลิงก์ที่ตรงกับเส้นทาง
        var links = document.querySelectorAll('#navbarSupportedContent ul li a');
        links.forEach(function(link) {
            var href = link.getAttribute('href');
            if (href && href.includes(path)) {
                link.parentElement.classList.add('active');
            }
        });
    });
</script>
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>

<script async defer src="https://cdnjs.cloudflare.com/ajax/libs/dragula/3.7.2/dragula.js"></script>
<script src="//cdnjs.cloudflare.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
<script src="https://code.jquery.com/jquery-3.4.1.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/popper.js@1.16.1/dist/umd/popper.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.1/dist/js/bootstrap.min.js"></script>
<script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>
<script src="<?php echo base_url('asset/vendor/js/extended-ui-sweetalert2.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/bootstrap/flatpickr.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/bootstrap/pickr.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/bootstrap/bootstrap-datepicker.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/bootstrap/jquery-timepicker.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/bootstrap/forms-picker1.js') ?>"></script>
<script src="<?php echo base_url('asset/vendor/libs/sweetalert2/sweetalert2.js') ?>"></script>
<script>
    $(document).ready(function() {});
    productionLineStatus();
    productionPlan();
    productionOPE();
    productionOPEByProduction();
    datatableLossStatus();
    productionMan();
    productionSumLoss();
    setInterval(productionLineStatus, 16000);
    // setInterval(productionPlan, 15000);
    setInterval(productionOPE, 60000);
    setInterval(productionOPEByProduction, 10000);
    setInterval(productionMan, 10000);
    setInterval(productionSumLoss, 10000);
    // setInterval(datatableLossStatus, 60000);
    // ProductionLineStatus
    function productionLineStatus() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionLineStatus",
            type: "GET",
            dataType: "json",
            success: function(response) {
                $("#LINEOn").empty();
                $("#LINEOff").empty();
                // $("#lineOn").text(response[0].LINEOn);
                // $("#lineOff").text(response[0].LINEOff);
                $("#LINEOn").append('<span class="complete" style="font-size: 30px;color: #11ffb1;font-weight: 900;">' + response[0].LINEOn + '</span>');
                $("#LINEOff").append('<span class="complete" style="font-size: 30px;color: #fc0d42;font-weight: 900;">' + response[0].LINEOff + '</span>');
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    // ProductionLineStatus
    // ProductionPlan
    function productionPlan() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionPlan",
            type: "GET",
            dataType: "json",
            success: function(response) {
                $("#totalPlan").empty();
                $("#totalRemain").empty();
                $("#totalActual").empty();
                $(".progress-moved .progress-bar2").empty();
                $(".pie-chart-line").empty();
                $("#utilizationPer").empty();
                $("#totalPlan").append('<span class="complete" style="font-size: 20px;color: #30ff96;font-weight: 100;">' + response[0].TOTALPlan + ' <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 600;">pcs.</span></span>');
                $("#totalRemain").append('<span class="complete" style="font-size: 20px;color: #fb0969;font-weight: 100;">- ' + response[0].TOTALRemain + ' <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 600;">pcs.</span></span>');
                $("#totalAct").append('<span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 100;">' + response[0].TOTALActual + ' <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 600;">pcs.</span></span>');
                $("#totalDiff").append('<span class="complete" style="font-size: 20px;color: #fb0969;font-weight: 100;">- ' + response[0].TOTALRemain + ' <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 600;">pcs.</span></span>');
                let totalActual = parseInt((response[0].TOTALActual / response[0].TOTALPlan) * 100);
                let progressUtilization = ((totalActual * 471) / 100) - 471;
                // alert( progressUtilization);
                $("#utilizationPer").append(`<span class="number">` + totalActual + `</span>
                                            <span class="symbol">%</span>`)
                $(".pie-chart-line").css({
                    "stroke-dashoffset": progressUtilization
                });
                $(".progress-moved .progress-bar2").css({
                    "width": totalActual + '%', // No need for extra quotes around the variable
                    "box-shadow": "0px 0px 5px 0px #36ffb7",
                    "background": "linear-gradient(90deg, #00f0ff, #37ffb4)",
                    "animation": "progressAnimation 6s",
                    "display": "flex",
                    "justify-content": "right",
                    "align-items": "right",
                    "height": "100%",
                    "color": "rgb(0, 0, 0)",
                    "font-size": "20px",
                    "font-weight": "bold",
                    "padding": "0px 5px"
                });
                $("#totalActual").append(response[0].TOTALActual);
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    // ProductionPlan
    // ProductionSumLoss
    function productionSumLoss() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionSumLoss",
            type: "GET",
            dataType: "json",
            success: function(response) {
                $("#dataSumLoss").empty();
                
                $("#dataSumLoss").append(`<span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 100;">Brake Down Loss</span><span class="complete" style="font-size: 20px;color: #fb0969;font-weight: 600;"> `+ response[0].MAJOR +` <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 100;">Case.</span></span>
                <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 100;"> / Production Loss</span><span class="complete" style="font-size: 20px;color: #fbcc09;font-weight: 600;"> `+ response[0].MINOR +` <span class="complete" style="font-size: 20px;color: #ffffff;font-weight: 100;">Case.</span></span>
                `);
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    
    // ProductionSumLoss
    // productionOPE
    function productionOPE() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionOPE",
            type: "GET",
            dataType: "json",
            success: function(response) {
                // OPE //
                const OPE = response[0].PEROPE;
                const total = 88100;
                const resultOPE = Math.floor((OPE / 100) * total);
                const svgPercentage = Math.floor((OPE / 100) * 100);
                const formattedResultOPE = resultOPE.toLocaleString();
                $("#PEROPE").text(`${svgPercentage}%`);
                const circleElement = document.querySelector('#PEROPECHART');
                circleElement.setAttribute('stroke-dasharray', formattedResultOPE);
                // OPE //
                // A //
                const PERA = response[0].PERA;
                console.log(PERA);
                const totalPERA = 88100;
                const resultA = Math.floor((PERA / 100) * totalPERA);
                const svgPercentageA = Math.floor((PERA / 100) * 100);
                const formattedResultA = resultA.toLocaleString();
                $("#PERA").text(`${svgPercentageA}%`);
                const circleElementA = document.querySelector('#PERACHART');
                circleElementA.setAttribute('stroke-dasharray', formattedResultA);
                // A //
                // P //
                const PERP = response[0].PERP;
                console.log(PERP);
                const totalPERP = 88100;
                const resultP = Math.floor((PERP / 100) * totalPERP);
                const svgPercentageP = Math.floor((PERP / 100) * 100);
                const formattedResultP = resultP.toLocaleString();
                $("#PERP").text(`${svgPercentageP}%`);
                const circleElementP = document.querySelector('#PERPCHART');
                circleElementP.setAttribute('stroke-dasharray', formattedResultP);
                // P //
                // Q //
                const PERQ = response[0].PERQ;
                console.log(PERQ);
                const totalPERQ = 88100;
                const resultQ = Math.floor((PERQ / 100) * totalPERQ);
                const svgPercentageQ = Math.floor((PERQ / 100) * 100);
                const formattedResultQ = resultP.toLocaleString();
                $("#PERQ").text(`${svgPercentageQ}%`);
                const circleElementQ = document.querySelector('#PERPCHART');
                circleElementQ.setAttribute('stroke-dasharray', formattedResultQ);
                // Q //
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    // productionOPE
    // productionOPEByProduction
    function productionOPEByProduction() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionOPEByProduction",
            type: "GET",
            dataType: "json",
            success: function(response) {
                let categories = [];
                let opeData = [];
                // Loop through the data to extract categories (line_cd) and OEE percentages
                response.forEach(function(item) {
                    categories.push(item.DEPCD);
                    opeData.push(item.PEROPE + "%");
                });
                console.log("data >> " + opeData);
                var optionsOPE = {
                    series: [{
                        name: 'OPE % = ',
                        data: opeData,
                    }],
                    chart: {
                        type: 'bar',
                        height: 250,
                        stacked: true,
                        stackType: opeData + '%',
                        foreColor: '#ffffff' // กำหนดสีฟอนต์เป็นสีขาว
                    },
                    responsive: [{
                        breakpoint: 480,
                        options: {
                            legend: {
                                position: 'bottom',
                                offsetX: -10,
                                offsetY: 0
                            }
                        }
                    }],
                    xaxis: {
                        categories: categories
                    },
                    fill: {
                        type: 'gradient',
                        gradient: {
                            shade: 'dark',
                            type: 'vertical',
                            shadeIntensity: 0.5,
                            gradientToColors: ['#22ffcc'], // สีที่จะแสดงที่ปลายด้านขวา
                            inverseColors: true,
                            opacityFrom: 1,
                            opacityTo: 1,
                            stops: [0, 100]
                        }
                    },
                    legend: {
                        position: 'bottom',
                        offsetX: 0,
                        offsetY: 50,
                        labels: {
                            style: {
                                fontWeight: 'bold' // Set font weight to bold for legend labels
                                //  foreColor: '#000000'
                            }
                        }
                    },
                    plotOptions: {
                        bar: {
                            horizontal: false,
                            borderRadius: 5,
                            columnWidth: '85%', // กำหนดความกว้างของแท่งเป็น 50% ของพื้นที่

                        }
                    },
                    colors: ['#31e0e9'], // กำหนดสีเริ่มต้นของแท่งเป็นสีฟ้า
                    title: {
                        style: {
                            fontWeight: 'bold' // Set chart title font weight to bold (if any)
                            // foreColor: '#000000'
                        }
                    },
                    dataLabels: {
                        enabled: true, // เปิดการแสดงค่าบนแท่ง
                        style: {
                            fontSize: '16px',
                            fontWeight: '900',
                            colors: ['#000000'] // กำหนดสีของตัวเลขบนแท่งกราฟ (เหลือง)
                        },
                        formatter: function(val) {
                            return val + " %"; // เพิ่ม % เข้าไปในการแสดงผล
                        }
                    },
                    tooltip: {
                        theme: 'dark',
                        y: {
                            formatter: function(value) {
                                return value + " %"; // แสดง % ใน tooltip
                            }
                        }
                    }
                };
                var chartOPE = new ApexCharts(document.querySelector("#chartOEE"), optionsOPE);
                chartOPE.render();

                chartOPE.updateOptions({
                    series: [{
                        name: 'OPE % =',
                        data: opeData // Use the updated OEE data from the server
                    }],
                    xaxis: {
                        categories: categories // Use the updated categories
                    }
                });
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    // productionOPEByProduction
    // datatableLossStatus
    function datatableLossStatus() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionLossStatus",
            dataType: 'json',
            success: function(data) {
                // Assume all objects in the data have the same keys
                var firstRow = data[0];
                var columns = Object.keys(firstRow).map(function(key) {
                    return {
                        "data": key
                    };
                });
                console.log(columns);
                var combinedColumns = [{
                        "data": "NO",
                        "render": function(data, type, row) {
                            return '<span style="text-align:center;">' + row.NO + '</span>';
                        }
                    },
                    {
                        "data": "LINECD"
                    },
                    {
                        "data": "LOSSDETAIL",
                        "render": function(data, type, row) {
                            const lossDetail = row.LOSSDETAIL.substring(0, 2);
                            if (lossDetail == "K " || lossDetail == "K1" || lossDetail == "K2" || lossDetail == "K3") {
                                return '<span style="color: #fe0a31;text-shadow: 0 0 0px #ff0c43, 0 0 0px #ff0b45, 0 0 1px #ff0c3d, 0 0 4px #ff0c42;">' + row.LOSSDETAIL + '</span>';
                            } else {
                                return '<span style="color: #fcce07;text-shadow: 0 0 0px #ffb000, 0 0 0px #ffa400, 0 0 1px #cc6a00, 0 0 4px #edd10a;">' + row.LOSSDETAIL + '</span>';
                            }
                        }
                    },
                    {
                        "data": "LOSSTIME",
                        "render": function(data, type, row) {
                            return '<span>' + row.LOSSTIME + ' Mins</span>';
                        }
                    },
                    // {
                    //     "data": "FLGLOSS",
                    //     "render": function(data, type, row) {
                    //         return '<span style="text-align:center;">Inprogress</span>';
                    //     }
                    // }
                ];

                // Initialize DataTable with modified columns and hide pagination and info, disable sorting
                var table = $('#datatableLossStatus').DataTable({
                    destroy: true,
                    data: data,
                    columns: combinedColumns,
                    lengthChange: false,
                    searching: false,
                    paging: false,
                    info: false,
                    ordering: false,
                    pageLength: 10, // Show only 10 records initially
                    scrollY: '540px', // Enable vertical scrolling
                    scrollCollapse: true
                });

                // Variable to keep track of the current row
                var currentRow = 0;

                // Function to move the table up by 1 record
                function scrollUpOneRow() {
                    // Scroll the table up by 1 row
                    if (currentRow >= data.length - 10) {
                        currentRow = 0; // Reset to the first row when reaching the end
                    } else {
                        currentRow++;
                    }

                    // Get the updated range of 10 records
                    var newData = data.slice(currentRow, currentRow + 10);
                    table.clear().rows.add(newData).draw(); // Update the DataTable
                }

                // Set interval to update table every 3 seconds (3000 ms)
                setInterval(scrollUpOneRow, 10000); // Adjust the interval time as needed
            }
        });


    }
    // datatableLossStatus
    // productionMan
    function productionMan() {
        $.ajax({
            url: "http://192.168.161.102:8082/api/dashboardProductionMan",
            type: "GET",
            dataType: "json",
            success: function(response) {
                let categories = [];

                let remainMan = [];
                let useMan = [];
                // Loop through the data to extract categories (line_cd) and OEE percentages
                response.forEach(function(item) {
                    categories.push(item.PD);
                    remainMan.push(item.REMAINMAN);
                    useMan.push(item.USEMAN);
                });
                var optionsMan = {
                    series: [{
                        name: 'Present',
                        data: useMan
                    }, {
                        name: 'Absent',
                        data: remainMan
                    }],
                    chart: {
                        type: 'bar',
                        height: 250,
                        stacked: true,
                        stackType: '100%',
                        foreColor: '#ffffff' // กำหนดสีฟอนต์เป็นสีขาว
                    },
                    colors: ['#31e0e9', '#FF4560'],
                    responsive: [{
                        breakpoint: 480,
                        options: {
                            legend: {
                                position: 'bottom',
                                offsetX: -10,
                                offsetY: 0
                            }
                        }
                    }],
                    xaxis: {
                        categories: categories,
                    },
                    fill: {
                        opacity: 1
                    },
                    legend: {
                        position: 'top',
                        offsetX: 0,
                        offsetY: 5
                    },
                };
                var chartMan = new ApexCharts(document.querySelector("#chartMan"), optionsMan);
                chartMan.render();

                chartMan.updateOptions({
                    series: [{
                        name: 'Present',
                        data: useMan
                    }, {
                        name: 'Absent',
                        data: remainMan
                    }],
                    xaxis: {
                        categories: categories // Use the updated categories
                    }
                });
            },
            error: function(xhr, status, error) {
                console.error("Error:", error);
            }
        });
    }
    // productionMan
</script>
</body>

</html>