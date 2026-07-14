$(document).ready(function () {
    localStorage.clear();
    var tblProductionByHourA = $('#tblProductionByHourA').DataTable({
        "pageLength": 5,
        lengthMenu: [5, 15, 50, 100],
        "orderCellsTop": false,
        "bFilter": true,
        "bSort": true,
        "excludedColumns": [1, 2, 3],
        "zeroIndexed": false,
        "cache": false,
        "ajax": {
            "url": "../production/selActualHourA",
            "dataSrc": 'data',
            "data": function (d) {
                console.log(d)
                d.selectStartDate = $('#selStartDate').val();
                d.selectDepartment = $('#selDepartment').val();
                d.selectLineCode = $('#selLineCode').val();
            },
            beforeSend: function () {
                $(".wrapper").attr('style', 'display');
            },
            error: function (request, status, error) {
                alert("Error");
            },
            complete: function () {
                $(".wrapper").attr('style', 'display:none');
            },
        },
        "columns": [{
            "data": "line_cd"
        },
        {
            "data": "wi_plan"
        },
        {
            "data": "item_cd"
        },
        {
            "data": "wi_plan",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    row = '<div class="col-12" style="background: #fff;padding: 3px 0px;height: 30px;font-weight: 500;margin: 0px 0px;border-bottom: 2px solid #f1f1f1;color: #1c6d81;">ACT HOUR</td></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 30px;color: #000;font-weight: 500;margin: -1px 0px;/* border-bottom: 1px solid #f1f1f1; */">ACT TOTAL</td></div>'
                }
                return row;
            },
        },
        {
            "data": "TIME1",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    var startTime = "08:00:00";
                    var endTime = "08:59:00";
                    if (row.TIME1 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME1 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME1 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME2",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "08:59:01";
                    var endTime = "09:59:00";
                    if (row.TIME2 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME2 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME22 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME3",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "09:59:01";
                    var endTime = "10:59:00";
                    if (row.TIME3 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME3 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME33 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME4",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "10:59:01";
                    var endTime = "11:59:00";
                    if (row.TIME4 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME4 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME44 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME5",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "11:59:01";
                    var endTime = "12:59:00";
                    if (row.TIME5 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME5 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME55 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME6",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "12:59:01";
                    var endTime = "13:59:00";
                    if (row.TIME6 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME6 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME66 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME7",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "13:59:01";
                    var endTime = "14:59:00";
                    if (row.TIME7 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME7 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME77 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME8",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "14:59:01";
                    var endTime = "15:59:00";
                    if (row.TIME8 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME8 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME88 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME9",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "15:59:01";
                    var endTime = "16:59:00";
                    if (row.TIME9 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME9 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME99 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME10",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "16:59:01";
                    var endTime = "17:59:00";
                    if (row.TIME10 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME10 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME100 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME1111",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {
                    var startTime = "17:59:01";
                    var endTime = "18:59:00";
                    if (row.TIME1111 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME1111 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME111 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME12",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {
                    var startTime = "18:59:01";
                    var endTime = "19:59:00";
                    if (row.TIME12 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME12 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME122 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblProductionByHourA, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
    var tblProductionByHourB = $('#tblProductionByHourB').DataTable({
        "pageLength": 5,
        lengthMenu: [5, 15, 50, 100],
        "orderCellsTop": false,
        "bFilter": true,
        "bSort": true,
        "excludedColumns": [1, 2, 3],
        "zeroIndexed": false,
        "cache": false,
        "ajax": {
            "url": "../production/selActualHourB",
            "dataSrc": 'data',
            "data": function (d) {
                console.log(d)
                d.selectStartDate = $('#selStartDate').val();
                d.selectDepartment = $('#selDepartment').val();
                d.selectLineCode = $('#selLineCode').val();
            },
        },
        "columns": [{
            "data": "line_cd"
        },
        {
            "data": "wi_plan"
        },
        {
            "data": "item_cd"
        },
        {
            "data": "wi_plan",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    row = '<div class="col-12" style="background: #fff;padding: 3px 0px;height: 30px;font-weight: 500;margin: 0px 0px;border-bottom: 2px solid #f1f1f1;color: #1c6d81;">ACT HOUR</td></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 30px;color: #000;font-weight: 500;margin: -1px 0px;/* border-bottom: 1px solid #f1f1f1; */">ACT TOTAL</td></div>'
                }
                return row;
            },
        },
        {
            "data": "TIME1",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    var startTime = "20:00:00";
                    var endTime = "20:59:00";
                    if (row.TIME1 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME1 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME1 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME2",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "20:59:01";
                    var endTime = "21:59:00";
                    if (row.TIME2 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME2 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME22 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME3",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "21:59:01";
                    var endTime = "22:59:00";
                    if (row.TIME3 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME3 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME33 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME4",
            "render": function (data, type, row, meta) {
                if (type === 'display') {

                    var startTime = "22:59:01";
                    var endTime = "23:59:00";
                    if (row.TIME4 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME4 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME44 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME5",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "23:59:01";
                    var endTime = "00:59:00";
                    if (row.TIME5 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME5 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME55 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME6",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "00:59:01";
                    var endTime = "01:59:00";
                    if (row.TIME6 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME6 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME66 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME7",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "01:59:01";
                    var endTime = "02:59:00";
                    if (row.TIME7 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME7 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME77 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME8",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "02:59:01";
                    var endTime = "03:59:00";
                    if (row.TIME8 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME8 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME88 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME9",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "03:59:01";
                    var endTime = "04:59:00";
                    if (row.TIME9 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME9 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME99 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME10",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {

                    var startTime = "04:59:01";
                    var endTime = "05:59:00";
                    if (row.TIME10 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME100 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME100 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;

                }
                return data;
            },
        },
        {
            "data": "TIME1111",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {
                    var startTime = "05:59:01";
                    var endTime = "06:59:00";
                    if (row.TIME1111 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME1111 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME111 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        {
            "data": "TIME12",
            "render": function (data, type, row, meta) {
                // alert(data);
                if (type === 'display') {
                    var startTime = "06:59:01";
                    var endTime = "07:59:00";
                    if (row.TIME12 != '0') {
                        row = '<button style="max-width: 100%;width: 100%;height: 58px;background: #fff;border: 0px solid;" class="cpc-atc-button6"  type="button" data-bs-toggle="modal" data-bs-target="#Modal_loss" onclick = get_date_loss(\'' + row.wi_plan + '\',\'' + startTime + '\',\'' + endTime + '\'); ><div class="col-12" style="background: #fff;padding: 0px 0px;height: 20px;font-weight: 600;border-bottom: 2px solid #f1f1f1;color: #1c6d81;"><span style="margin-top: -5px;"><span>' + row.TIME12 + '</span></div><div class="col-12" style="background: #fff;padding: 7px 0px;height: 20px; color: #000;font-weight: 600;margin: -1px 0px;"><span>' + row.TIME122 + '</span></div></button>'
                    } else {
                        row = '';
                    }
                    data = row;
                }
                return data;
            },
        },
        ],
    });
    $.fn.dataTable.ext.errMode = 'throw';
    new $.fn.dataTable.FixedHeader(tblProductionByHourB, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$('#btnSearchProductionHour').click(function (e) {
    $('#tblProductionByHourA').DataTable().clear().draw();
    $('#tblProductionByHourB').DataTable().clear().draw();
    $('#tblProductionByHourA').DataTable().ajax.reload();
    $('#tblProductionByHourB').DataTable().ajax.reload();
    return false;
});
$(document).ready(function () {
    // setInterval(function(){
    //     alert("wow");
    //     $('#datatableProductionByHourA').DataTable().clear().draw();
    // $('#datatableProductionByHourB').DataTable().clear().draw();
    //         }, 15000);
    $('select[name="selDepartment"]').on('change', function () {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function (data) {
                console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});