$(document).ready(function () {
    // $(".wrapper").attr('style', 'display:none');
    var tblDefectDetail = $('#tblDefectDetail').DataTable({
        "lengthMenu": [10, 100, 500, 9999],
        "ajax": {
            "url": "../leader/getDefectDetail",
            "dataType": 'Json',
            "data": function (d) {
                // console.log(d);
                d.selectStartDate = $("#selStartDate").val();
                d.selectEndDate = $("#selEndDate").val();
                d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
                d.selectDefectCode = $("#selDefectCode").val();
                d.selectPartType = $("#selPartType").val();
                d.selectDefectType = $("#selDefectType").val();
            },
            "destroy": true,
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
        "columns": [
            {
                "data": "da_line_cd"
            },
            {
                "data": "da_wi_no"
            },
            {
                "data": "da_item_cd"
            },
            {
                "data": "da_item_type",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.da_item_type == 'FG') {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 12px 15px;background-color: #283a72 !important;color: #00ff4e !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-6px;"></i>FINISH GOODS</span>';
                        } else {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 12px 15px;background-color: #283a72 !important;color: #ffd700 !important !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-6px;"></i>CHILD PART</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "da_type",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.da_type == 1) {
                            row = '<span class="badge bg-label-danger me-1" style="padding: 10px 15px;background-color: #e34127 !important;color: #ffffff !important;"><i class="menu-icon tf-icons bx bxs-x-circle" style="margin-top:-6px;"></i>NG</span>';
                        } else {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 10px 15px;background-color: #ffb20c !important;color: #ffffff !important;"><i class="menu-icon tf-icons bx bxs-alarm-exclamation" style="margin-top:-6px;"></i>NC</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "da_menu",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.da_menu == '1') {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 12px 15px;background-color: #2258b7 !important;color: #00ffe4 !important;"><i class="menu-icon tf-icons bx bx-run" style="margin-top:-6px;"></i>Production</span>';
                        } else {
                            row = '<span class="badge bg-label-warning me-1" style="    padding: 12px 15px;background-color: #4dd3b2 !important;color: #ffffff !important;"><i class="menu-icon tf-icons bx bx-meh-blank" style="margin-top:-6px;"></i>Admin</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "da_defect_name"
            },
            {
                "data": "da_qty"
            },
            {
                "data": "da_seq_no"
            },
            {
                "data": "da_lot_no",
            },
            {
                "data": "da_actual_date"
            },
            {
                "data": "da_wi_no",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        var WIPLAN = row.da_wi_no;
                        var ITEMCD = row.da_item_cd;
                        var SEQNO = row.da_seq_no;
                        var LOTNO = row.da_lot_no;
                        var PWIID = row.pwi_id;
                        var DTST = row.da_st_dt;
                        var DTET = row.da_en_dt;
                        var TYPE = row.da_type;
                        row = '<button type="button" class="btn btn-icon btn-success me-2" id="btnSearchDefectDetail" data-bs-toggle="modal" data-bs-target="#modalSearchDefectDetail" onclick="viewDataDefectTransaction(\'' + WIPLAN + '\',\'' + ITEMCD + '\',\'' + SEQNO + '\',\'' + LOTNO + '\',\'' + PWIID + '\',\'' + DTST + '\',\'' + DTET + '\',\'' + TYPE + '\');"><span class="tf-icons bx bx-search-alt" style="margin-top:-1px;"></span></button>';

                    }
                    return row;
                },
            },
        ],

        "createdRow": function (row, data, dataIndex) {
            // console.log(data["da_wi_no"]);
            $('td:eq(4)', row).css('text_align', 'left');
            if (data["da_line_cd"] === 'TOTAL') {
                $('td:eq(0)', row).css('font-weight', '600');
                $('td:eq(0)', row).css('font-size', '14px');
                $('td:eq(0)', row).css('color', '#2c2c2c');
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(4)', row).css('display', 'none');
                $('td:eq(5)', row).css('display', 'none');
                $('td:eq(6)', row).css('display', 'none');
                $('td:eq(9)', row).css('display', 'none');
                $('td:eq(10)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(8)', row).attr('colspan', 4);
                $('td:eq(0)', row).attr('colspan', 7);
                $('td:eq(7)', row).css('font-weight', '600');
                $('td:eq(7)', row).css('font-size', '14px');
                $('td:eq(7)', row).css('background', 'rgb(151 220 172)');
                $('td:eq(7)', row).css('color', '#2c2c2c');
                $(row).css("background-color", "rgb(240 240 240)");
                $(row).css("height", "25px");
                $(row).css("color", "white");
                $(row).css("font-size", "14px");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
            $('td:eq(4)').css('text_align', 'left');
        },
    });
    new $.fn.dataTable.FixedHeader(tblDefectDetail, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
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
                // console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
        var line = 'All';
        $.ajax({
            type: "POST",
            url: "../leader/selDefectLine",
            data: {
                data: line,
            },
            dataType: 'json',
            success: function (data) {
                // console.log(data);
                // alert($("#selLineCode").val());
                $('select[name="selDefectCode"]').empty();
                $('select[name="selDefectCode"]').append('<option selected value="All">All</option>');
                $.each(data, function (key, value) {
                    $('select[name="selDefectCode"]').append('<option value="' + value.def_id + '">' + value.defect_cd + ' : ' + value.defect_name + '</option>');
                });
            }
        });
    });
    $('select[name="selLineCode"]').on('change', function () {

        var lineCd = $(this).val();
        // alert(lineCd);
        if ($("#selLineCode").val() == 'All') {

        } else {
            $.ajax({
                type: "POST",
                url: "../leader/selDefectLine",
                data: {
                    data: lineCd
                },
                dataType: 'json',
                success: function (data) {
                    $('select[name="selDefectCode"]').empty();
                    $('select[name="selDefectCode"]').append('<option selected value="All">All</option>');
                    $.each(data, function (key, value) {
                        $('select[name="selDefectCode"]').append('<option value="' + value.defect_cd + '">' + value.defect_cd + ' : ' + value.defect_name + '</option>');
                    });
                }
            });
        }


    });
})
$('#btnSearchDefectDetail').click(function (e) {
    $('#tblDefectDetail').DataTable().clear().draw();
    $('#tblDefectDetail').DataTable().ajax.reload();
    return false;
});
function viewDataDefectTransaction(wi, item, seq, lot, pwiid, st, et, type) {
    var row = '';
    row += '<span style="font-size: 1rem;font-weight: 600;color: #5f5f5f;margin: 0% 2.4%;">WI : ' + wi + ' | PART NO : ' + item + ' | SEQ NO : ' + seq + ' | LOT NO : ' + lot + '';
    $("#defectDetail").html(row);
    // alert( wi + ' '  + item + ' ' + seq + ' ' + lot + ' ' + pwiid + ' ' + st + ' ' + et + ' ' );
    var tblDefectDetailTransaction = $('#tblDefectDetailTransaction').DataTable({
        "destroy": true,
        "lengthMenu": [10, 100, 500, 9999],
        "ajax": {
            "url": "../leader/selDefectLineTransaction",
            "dataType": 'Json',
            "data": function (d) {
                d.WI = wi;
                d.ITEM = item;
                d.SEQ = seq;
                d.LOT = lot;
                d.PWIID = pwiid;
                d.ST = st;
                d.ET = et;
                d.TYPE = type;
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
        "columns": [
            {
                "data": "dt_line_cd"
            },
            {
                "data": "dt_item_type",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.dt_item_type == 'FG') {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 12px 15px;background-color: #283a72 !important;color: #00ff4e !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-6px;"></i>FINISH GOODS</span>';
                        } else {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 12px 15px;background-color: #283a72 !important;color: #ffd700 !important !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-6px;"></i>CHILD PART</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "dt_type",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.dt_type == 1) {
                            row = '<span class="badge bg-label-danger me-1" style="padding: 10px 15px;background-color: #e34127 !important;color: #ffffff !important;"><i class="menu-icon tf-icons bx bxs-x-circle" style="margin-top:-6px;"></i>NG</span>';
                        } else {
                            row = '<span class="badge bg-label-warning me-1" style="padding: 10px 15px;background-color: #ffb20c !important;color: #ffffff !important;"><i class="menu-icon tf-icons bx bxs-alarm-exclamation" style="margin-top:-6px;"></i>NC</span>';
                        }
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
            {
                "data": "dt_seq_no"
            },
            {
                "data": "dt_qty"
            },
            {
                "data": "dt_actual_date"
            },
            {
                "data": "dt_updated_date"
            },
            {
                "data": "dt_updated_by",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        let userID = row.dt_updated_by;
                        let userIDSplit = userID.split(" ");
                        let user1 = userIDSplit[0];
                        let user2 = userIDSplit[3];
                        let user3 = userIDSplit[6];
                        let user4 = userIDSplit[9];
                        let user5 = userIDSplit[12];
                        // alert(user2);
                        row = '<ul class="list-unstyled users-list m-0 avatar-group d-flex align-items-center">';
                        if (user1 != " ") {
                            row += '<li data-bs-toggle="tooltip" style="width: 2.125rem;height: 2.125rem;" data-popup="tooltip-custom" data-bs-placement="top" class="avatar avatar-xs pull-up" title="" data-bs-original-title="Lilian Fuller">';
                            row += '<img src="../asset/img_emp/' + user1 + '.jpg" alt="Avatar" class="rounded-circle">';
                            row += '</li>';
                        } if (user2 != undefined) {
                            row += '<li data-bs-toggle="tooltip" style="width: 2.125rem;height: 2.125rem;" data-popup="tooltip-custom" data-bs-placement="top" class="avatar avatar-xs pull-up" title="" data-bs-original-title="Lilian Fuller">';
                            row += '<img src="../asset/img_emp/' + user2 + '.jpg" alt="Avatar" class="rounded-circle">';
                            row += '</li>';
                        } if (user3 != undefined) {
                            row += '<li data-bs-toggle="tooltip" style="width: 2.125rem;height: 2.125rem;" data-popup="tooltip-custom" data-bs-placement="top" class="avatar avatar-xs pull-up" title="" data-bs-original-title="Lilian Fuller">';
                            row += '<img src="../asset/img_emp/' + user3 + '.jpg" alt="Avatar" class="rounded-circle">';
                            row += '</li>';
                        } if (user4 != undefined) {
                            row += '<li data-bs-toggle="tooltip" style="width: 2.125rem;height: 2.125rem;" data-popup="tooltip-custom" data-bs-placement="top" class="avatar avatar-xs pull-up" title="" data-bs-original-title="Lilian Fuller">';
                            row += '<img src="../asset/img_emp/' + user4 + '.jpg" alt="Avatar" class="rounded-circle">';
                            row += '</li>';
                        } if (user5 != undefined) {
                            row += '<li data-bs-toggle="tooltip" style="width: 2.125rem;height: 2.125rem;" data-popup="tooltip-custom" data-bs-placement="top" class="avatar avatar-xs pull-up" title="" data-bs-original-title="Lilian Fuller">';
                            row += '<img src="../asset/img_emp/' + user5 + '.jpg" alt="Avatar" class="rounded-circle">';
                            row += '</li>';
                        }
                        row += '</ul>';
                        return row;
                    } else {
                        return "data";
                    }
                },
            },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["dt_line_cd"] === 'TOTAL') {
                $('td:eq(0)', row).css('font-weight', '600');
                $('td:eq(0)', row).css('font-size', '14px');
                $('td:eq(0)', row).css('color', '#2c2c2c');
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(0)', row).attr('colspan', 4);
                $('td:eq(4)', row).css('font-weight', '600');
                $('td:eq(4)', row).css('font-size', '14px');
                $('td:eq(4)', row).css('background', 'rgb(151 220 172)');
                $('td:eq(4)', row).css('color', '#2c2c2c');
                $('td:eq(6)', row).css('display', 'none');
                $('td:eq(7)', row).css('display', 'none');
                $('td:eq(5)', row).attr('colspan', 3);
                $(row).css("background-color", "rgb(240 240 240)");
                $(row).css("height", "25px");
                $(row).css("color", "white");
                $(row).css("font-size", "14px");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
            $('td:eq(4)').css('text_align', 'left');
        },
    });
}
function exportDefectProduction() {
    var tab_text = "<table border='1px'><tr bgcolor=''>";
    var textRange;
    var j = 0;
    tab = document.getElementById('tblDefectDetail'); // id of table
    for (j = 0; j < tab.rows.length; j++) {
        tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";
    }
    tab_text = tab_text + "</table>";
    tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, ""); //remove if u want links in your table
    tab_text = tab_text.replace(/<img[^>]*>/gi, ""); // remove if u want images in your table
    tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params
    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE ");
    if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./)) // If Internet Explorer
    {
        txtArea1.document.open("txt/html", "replace");
        txtArea1.document.write(tab_text);
        txtArea1.document.close();
        txtArea1.focus();
        sa = txtArea1.document.execCommand("SaveAs", true, "Say Thanks to Sumit.xls");
    } else //other browser not tested on IE 11
        sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));
    return (sa);
}