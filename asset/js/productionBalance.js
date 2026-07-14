$(document).ready(function () {
    localStorage.clear();
    var today = String(new Date().getDate()).padStart(2, '0');
    var alldata = '';
    var linedata = '';
    var mydate = new Date($('[name=selMonth]').val());
    var linecd = $('[name=selLineCode]').val();
    // var linecd = 'K1A003';
    var pdname = $('[name=selDepartment]').val();
    var selecteddate = $('[name=selMonth]').val();
    var month = mydate.getUTCMonth() + 1;
    var year = mydate.getUTCFullYear();
    var dayslength = daysInMonth(month, year);
    // alert(month);
    // alert(year);
    // alert(dayslength);
    // alert(pdname);
    // alert(linecd);
    var arrsat = [];
    var arrsun = [];
    var arrsum = [];
    var cnt = 0;
    var diff = 0;
    var balance = 0;
    var diffsup = 0;
    var diffpro = 0;
    var diffbalance = 0;
    var sumsup = 0;
    var sumpro = 0;
    var sumdiff = 0;
    var sumbalance = 0;
    var sumeachdaysup = [];
    var sumeachdaypro = [];
    var sumeachdaydiff = [];
    var sumeachdayba = [];
    for (var j = 0; j < dayslength; j++) {
        sumeachdaysup[j] = 0;
        sumeachdaypro[j] = 0;
        sumeachdaydiff[j] = 0;
        sumeachdayba[j] = 0;
    }
    if (linecd == 'All') {
        for (var i = 1; i <= dayslength; i++) {
            mydate.setDate(i);
            if (mydate.getDay() === 6) {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
                arrsat.push(i);
            } else if (mydate.getDay() === 0) {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
                arrsun.push(i);
            } else {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
            }
        }
    } else {
        for (var i = 1; i <= dayslength; i++) {
            mydate.setDate(i);
            if (mydate.getDay() === 6) {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
                arrsat.push(i);
            } else if (mydate.getDay() === 0) {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
                arrsun.push(i);
            } else {
                linedata += '<th><a style="color: #00ff10;" href="<?php echo base_url() ?>actualreal/actualSumBalance?pdname=' + pdname + '&linecd=' + linecd + '&selecteddate=' + selecteddate + '&day=' + i + ' ">' + i + '</a></th>';
            }
        }
    }
    $.getJSON("http://192.168.161.207/tbkk_shopfloor_sys_design/production/getBalanceAll/" + month + '/' + year + '/' + dayslength + '/' + pdname + '/' + linecd, function (data) {
        // console.log(data);
        alldata += '<table id="actsumTable" class="table table-bordered">'
        alldata += '<thead >';
        lineCheck = '';
        alldata += '<tr style="background: #46739f;border:2px solid #303943;">';
        alldata += '<th style="font-weight: 700;color:white;vertical-align : middle;text-align:center;border-left: 2px solid black;style="color: #4e5b68;"">LINE CD</th>';
        alldata += '<th style="font-weight: 700;color:white;vertical-align : middle;text-align:center;border-left: 0px solid black;">' + 'ITEM CD' + '</th>';
        alldata += '<th ></th>';
        alldata += linedata;
        alldata += '<th style="color:white;border-right: 2px solid black;">Total</th>';
        alldata += '</tr >';
        alldata += '</thead >';
        alldata += '<tbody >';
        $.each(data.data, function (key, value) {
            alldata += '<tr style="outline-width:thin; outline-style:solid;">';
            alldata += '<td rowspan="6" style="vertical-align : middle;text-align:center;font-weight: 700;border-left: 2px solid;font-size: 14px;style="color: #4e5b68;"">' + value.LINE_CD + '</td>';
            alldata += '<tr style="outline-width:thin; outline-style:solid;">';
            alldata += '<td rowspan="5" style="background:#fff !important;color:#000000;vertical-align:middle;text-align:center;font-size: 14px;font-weight: 400;"><b>' + value.ITEM_CD + '</b></td>';
            alldata += '</tr>';
            alldata += '</tr>';
            alldata += '<tr style="top: 10px;border-top: 2px solid black !important;" >';
            alldata += '<td style="background: ;color: black;font-weight: 600;">' + 'Plan' + '</td>';
            for (var key in data.data[cnt]) {
                for (var j = 0; j < dayslength; j++) {
                    if (key === "SumSupDay" + (j + 1)) {
                        if (!isNaN(data.data[cnt][key]) && data.data[cnt][key] !== null && data.data[cnt][key] != 0) {
                            alldata += '<td style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
                            sumsup += Number(data.data[cnt][key]);
                            sumeachdaysup[j] += Number(data.data[cnt][key]);
                        } else {
                            alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                        }
                    }
                }
            }
            alldata += '<td style="border-right: 2px solid #697a8d;">' + sumsup + '</td>';
            alldata += '</tr>';
            alldata += '<tr>';
            alldata += '<td style="background: ;color: black;font-weight: 600;">' + 'Actual' + '</td>';
            for (var key in data.data[cnt]) {
                for (var j = 0; j < dayslength; j++) {
                    if (key === "SumproDay" + (j + 1)) {

                        if (!isNaN(data.data[cnt][key]) && data.data[cnt][key] !== null && data.data[cnt][key] != 0) {
                            alldata += '<td style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
                            sumpro += Number(data.data[cnt][key]);
                            sumeachdaypro[j] += Number(data.data[cnt][key]);
                        } else {
                            alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                        }
                    }
                }
            }
            alldata += '<td style="border-right: 2px solid #697a8d;">' + sumpro + '</td>';
            alldata += '</tr>';
            alldata += '<tr style="top: 10px;">';
            alldata += '<td style="background: ;color: black;font-weight: 600;">' + 'Diff' + '</td>';
            for (var key in data.data[cnt]) {
                for (var j = 0; j < dayslength; j++) {
                    if (key === "SumSupDay" + (j + 1)) {
                        diffsup = Number(data.data[cnt][key]);
                    }
                    if (key === "SumproDay" + (j + 1)) {
                        diffpro = Number(data.data[cnt][key]);
                        diff = Number(today) === j + 1 ?
                            diffpro - diffsup :
                            diffpro - diffsup
                        sumdiff += diff;
                        sumeachdaydiff[j] += diff;
                        if (diff < 0) {
                            alldata += '<td class="zero" style="color: #4e5b68;">' + diff + '</td>';
                        } else if (diff > 0) {
                            alldata += '<td class="zero1" style="color: #4e5b68;">' + diff + '</td>';
                        } else {
                            alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                        }
                    }
                }
            }
            if (sumdiff < 0) {
                // style="border-right: 2px solid #697a8d;"
                alldata += '<td class="zero" style="color: #4e5b68;border-right: 2px solid #697a8d;">' + sumdiff + '</td>';
            } else if (sumdiff > 0) {
                alldata += '<td class="zero1" style="color: #4e5b68;border-right: 2px solid #697a8d;">' + sumdiff + '</td>';
            } else {
                alldata += '<td style="color: #4e5b68;border-right: 2px solid #697a8d;">' + sumdiff + '</td>';
            }
            alldata += '</tr>';
            alldata += '<tr style="top: 10px;border-bottom: 2px solid black !important;">';
            alldata += '<td style="background: ;color: black;font-weight: 600;">' + 'Accumulate' + '</td>';
            // for (var key in data.data[cnt]) {
            //     // 
            //     for (var j = 0; j < dayslength; j++) {
            //         // alert(key);
            //         if (key === "Sumbalance" + (j + 1)) {

            //             // alert("Sumbalance" + (j+1));
            //             if (!isNaN(data.data[cnt][key]) && data.data[cnt][key] !== null) {
            //                 // alldata += '<td >' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
            //                 sumbalance += Number(data.data[cnt][key]);
            //                 balance += sumbalance;
            //                 sumeachdayba[j] += Number(data.data[cnt][key]);
            //                 if (Number(data.data[cnt][key]).toFixed(0) < 0) {
            //                     // alert(sumbalance);
            //                     alldata += '<td class="zero" style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
            //                 } else if (Number(data.data[cnt][key]).toFixed(0) > 0) {
            //                     alldata += '<td class="zero1" style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
            //                 } else {
            //                     alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
            //                 }
            //             } else {
            //                 alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
            //             }
            //         }
            //     }
            // }
            // for (var key in data.data[cnt]) {
            //     for (var j=0 ;j<dayslength ;j++){
            //       if(key === "SumSupDay" + (j+1)){
            //         diffsup = Number(data.data[cnt][key]);
            //       }
            //         if(key === "SumproDay" +(j+1)){
            //         diffbalance = Number(data.data[cnt][key]);
            //         balance = Number(today) === j+1 
            //         ? diffbalance - diffsup 
            //         : diffbalance - diffsup
            //         sumbalance += balance;
            //         sumeachdayba[j] += balance;
            //         if (balance < 0) {
            //           alldata += '<td class="zero">'+ balance +'</td>';
            //         }else {
            //           alldata += '<td>'+ balance +'</td>';
            //         }
            //       } 
            //     }
            //   }
            for (var key in data.data[cnt]) {
                for (var j = 0; j < dayslength; j++) {
                    if (key === "Sumbalance" + (j + 1)) {
                        if (!isNaN(data.data[cnt][key]) && data.data[cnt][key] !== null && data.data[cnt][key] != 0) {
                            sumbalance += Number(data.data[cnt][key]);
                            balance = Number(today) === j+1 
                            ? diffbalance - diffsup 
                            : diffbalance - diffsup
                            sumeachdayba[j] += Number(data.data[cnt][key]);
                            if (Number(data.data[cnt][key]).toFixed(0) < 0) {
                                alldata += '<td class="zero" style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
                            } else if (Number(data.data[cnt][key]).toFixed(0) > 0) {
                                alldata += '<td class="zero1" style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
                            } else {
                                alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                            }
                        } else if ( key === "SumSupDay" + (j + 1) ) {
                            alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                        } else {
                            alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
                        }
                    }
                }
            }
            // for (var j=0 ;j<dayslength ;j++){
            //     if(key === "SumSupDay" + (j+1)){
            //       diffsup = Number(data.data[cnt][key]);
            //     }
            //       if(key === "SumprodDay" +(j+1)){
            //       diffbalance = Number(data.data[cnt][key]);
            //       balance = Number(today) === j+1 
            //       ? diffbalance - diffsup 
            //       : diffbalance - diffsup
            //       sumbalance += balance;
            //       sumeachdayba[j] += balance;
            //       if (balance < 0){
            //         alldata += '<td class="zero">'+ balance +'</td>';
            //       } else if ( Number(data.data[cnt][key]).toFixed(0) > 0 ) {
            //         alldata += '<td class="zero1" style="color: #4e5b68;">' + Number(data.data[cnt][key]).toFixed(0) + '</td>';
            //       } else {
            //         alldata += '<td style="background: #eaeaea;color: #4e5b68;"></td>';
            //       }
            //     } 
            //   }
            // }
            alldata += '<td style="border-right: 2px solid #697a8d;"></td>';
            alldata += '</tr>';
            sumsup = 0;
            sumpro = 0;
            sumdiff = 0;
            cnt++;
        });
        alldata += '<tr style="outline: thin solid">';
        alldata += '<td rowspan="5" calspan="3" style="border-bottom: 2px solid #697a8d;vertical-align : middle;text-align:center;font-weight: 700;border-left: 2px solid;font-size: 14px;">' + 'Total' + '</td>';
        alldata += '<td rowspan="5" style="border-bottom: 2px solid #697a8d;"></td>';
        alldata += '</tr>';
        alldata += '<tr>';
        alldata += '<td style="background:;color: black;font-weight: 600;">' + 'Plan' + '</td>';
        sumeachdaysup.forEach(item =>
            alldata += '<td>' + item + '</td>'
        );
        alldata += '<td style="border-right: 2px solid #697a8d;">' + calsumeachday(sumeachdaysup) + '</td>'
        alldata += '</tr>';
        alldata += '<tr>';
        alldata += '<td style="background:;color: black;font-weight: 600;">' + 'Actual' + '</td>';
        sumeachdaypro.forEach(item =>
            alldata += '<td>' + item + '</td>'
        );
        alldata += '<td style="border-right: 2px solid #697a8d;">' + calsumeachday(sumeachdaypro) + '</td>'
        alldata += '</tr>';
        alldata += '<tr>';
        alldata += '<td style="background: ;color: black;font-weight: 600;">' + 'Diff' + '</td>';
        $.each(sumeachdaydiff, function (index, item) {
            if (item < 0) {
                alldata += '<td class="zero">' + item + '</td>'
            } else if (item > 0) {
                alldata += '<td class="zero1">' + item + '</td>'
            } else {
                alldata += '<td>' + item + '</td>'
            }
        });
        if (calsumeachday(sumeachdaydiff) < '0') {
            alldata += '<td class="zero" style="border-right: 2px solid #697a8d;">' + calsumeachday(sumeachdaydiff) + '</td>'
        } else if (calsumeachday(sumeachdaydiff) > '0') {
            alldata += '<td class="zero1" style="border-right: 2px solid #697a8d;">' + calsumeachday(sumeachdaydiff) + '</td>'
        } else {
            alldata += '<td>' + calsumeachday(sumeachdaydiff) + '</td>'
        }
        alldata += '</tr>';
        alldata += '<tr>';
        alldata += '<td style="border-bottom: 2px solid #697a8d;background: ;color: black;font-weight: 600;">' + 'Accumulate' + '</td>';
        $.each(sumeachdayba, function (index, item) {
            if (item < 0) {
                alldata += '<td class="zero" style="border-bottom: 2px solid #697a8d;">' + item + '</td>'
            } else if (item > 0) {
                alldata += '<td class="zero1" style="border-bottom: 2px solid #697a8d;">' + item + '</td>'
            } else {
                alldata += '<td style="border-bottom: 2px solid #697a8d;">' + item + '</td>'
            }
        });
        alldata += '<td style="border-right: 2px solid #697a8d;border-bottom: 2px solid #697a8d"></td>'
        alldata += '</tr>';
        alldata += '</tbody >';
        alldata += '</table>'
        document.getElementById("tblActualBalance").innerHTML = alldata;

        arrsat.forEach(function (number) { // Saturday
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("background-color", "#d7c3fe"); //#CD7DE7
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("width", "2%"); //#CD7DE7
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("color", "#4e5b68"); //#CD7DE7
        });
        arrsun.forEach(function (number) { // Sunday
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("background-color", "#ffb5b5"); //#F7853C
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("width", "2%"); //#F7853C
            $("td").filter(":nth-child(" + ((number + 1)) + ")")
                .css("color", "#4e5b68"); //#F7853C
        });
        $('td.zero').css('background-color', '#fad9d9');
        $('td.zero').css('color', '#4e5b68');
        $('td.zero1').css('background-color', '#d6fed5');
        $('td.zero1').css('color', '#4e5b68');
        $(".wrapper").attr('style', 'display:none');
    });
})
function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
}
function calsumeachday(arr) {
    var sum = arr.reduce(function (a, b) {
        return a + b;
    }, 0);
    return sum;
}