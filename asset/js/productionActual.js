$(document).ready(function () {
    var tblActual = $('#tblActual').DataTable({
        "lengthMenu": [10, 100, 500, 9999],
        "ajax": {
            "url": "../production/getProoductionActual",
            "dataType": 'Json',
            "data": function (d) {
                console.log(d);
                d.selectStartDate = $("#selStartDate").val();
                d.selectEndDate = $("#selEndDate").val();
                d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
                d.selectShiftCode = $("#selShiftCode").val();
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
                "data": "LINE_CD"
            },
            {
                "data": "PLAN_DATE"
            },
            {
                "data": "SEQ_NO",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        if (row.SEQ_NO == 99) {
                            row = '';
                        } else {
                            row = row.SEQ_NO;
                        }
                    }
                    return row;
                },
            },
            {
                "data": "ITEM_CD"
            },
            {
                "data": "PLAN_QTY"
            },
            {
                "data": "ACT_QTY"
            },
            {
                "data": "LOT_NO"
            },
            {
                "data": "SHIFT_PRD",
            },
            {
                "data": "PRD_ST_DATE"
            },
            {
                "data": "PRD_END_DATE"
            },
            {
                "data": "WI"
            },
            {
                "data": "WI",
                "render": function (data, type, row, meta) {
                    if (type === 'display') {
                        var WIPLAN = row.WI;
                        var SEQPLAN = row.SEQ_NO;
                        var LOTNO = row.LOT_NO;
                        var SHIFT = row.SHIFT_PRD
                        if (row.PLAN_DATE === null) {
                            row = '<div></div>';
                        } else {
                            row = '<button type="button" class="btn btn-icon btn-warning" data-bs-toggle="modal" data-bs-target="#modalViewProduction" onclick = selProductionDetail(' + WIPLAN + ');><span class="tf-icons bx bx bx-search-alt"></span></button>';
                            row += '<button type="button" class="btn btn-icon btn-primary" data-bs-toggle="modal" data-bs-target="#modalViewMan" onclick = selWorkerActual(\'' + WIPLAN + '\',\'' + SEQPLAN + '\',\'' + LOTNO + '\',\'' + SHIFT + '\'); style="margin-left: 5px;"><span class="tf-icons bx bxs-user-circle"></span></button>';
                        }
                    }
                    return row;
                },
            },
        ],
        "createdRow": function (row, data, dataIndex) {

            if (data["PLAN_DATE"] === null) {
                $('td:eq(0)', row).css('font-weight', '600');
                $('td:eq(0)', row).css('font-size', '14px');
                $('td:eq(0)', row).css('color', '#2c2c2c');
                $('td:eq(3)', row).css('font-weight', '600');
                $('td:eq(3)', row).css('font-size', '14px');
                $('td:eq(3)', row).css('color', '#2c2c2c');
                $('td:eq(4)', row).css('font-weight', '600');
                $('td:eq(4)', row).css('font-size', '14px');
                $('td:eq(4)', row).css('background', 'rgb(192 231 204)');
                $('td:eq(4)', row).css('color', '#2c2c2c');
                $('td:eq(5)', row).css('font-weight', '600');
                $('td:eq(5)', row).css('font-size', '14px');
                $('td:eq(5)', row).css('background', 'rgb(151 220 172)');
                $('td:eq(5)', row).css('color', '#2c2c2c');
                $(row).css("background-color", "rgb(240 240 240)");
                $(row).css("height", "25px");
                $(row).css("color", "white");
                $(row).css("font-size", "14px");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    new $.fn.dataTable.FixedHeader(tblActual, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$('#btnSearchActual').click(function (e) {
    $('#tblActual').DataTable().clear().draw();
    $('#tblActual').DataTable().ajax.reload();
    return false;
});
async function exportActualProduction() {
    $(".wrapper").attr('style', 'display');
    var selectStartDate = $("#selStartDate").val();
    var selectEndDate = $("#selEndDate").val();
    var selectDepartment = $("#selDepartment").val();
    var selectLineCode = $("#selLineCode").val();
    const formData = new FormData();
    formData.append('selectStartDate', selectStartDate);
    formData.append('selectEndDate', selectEndDate);
    formData.append('selectDepartment', selectDepartment);
    formData.append('selectLineCode', selectLineCode);
    const response = await fetch(`http://192.168.161.207/excel_gen/report/Fa_detail`, {
        method: "POST",
        body: formData,
    })
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '');
    a.href = url;
    a.download = `FA_DETAIL_${selectStartDate}-${selectEndDate}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    $(".wrapper").attr('style', 'display:none');
}
$(document).ready(function () {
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
function selWorkerActual(wi, seq, lotno, shift) {
    var lotNo = lotno;
    var wi = wi;
    var seq = seq;
    var shift = shift;
    var tblWorkerProduction = $('#tblWorkerProduction').DataTable({
        "destroy": true,
        "ajax": {
            "type": "GET",
            "url": "../production/selWorkerActual",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = wi;
                d.seq = seq;
                d.lotNo = lotNo;
                d.shift = shift;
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
            "data": "staff_cd"
        },
        // {
        //     "data": "sau_fname"
        // },
        // {
        //     "data": "sau_lname"
        // },
        {
            "data": "prd_seq_no"
        },
        {
            "data": "updated_date"
        },
        ],
        "columnDefs": [
            {
                targets: 0,
                responsivePriority: 4,
                render: function (data, type, full, meta) {
                    // alert(full);
                    var $user_img = full['staff_cd'],
                        $name = full['staff_cd'],
                        $post = full['sau_fname'] + ' ' + full['sau_lname'];
                    if ($user_img) {
                        // For Avatar image
                        var $output = '<img src="../asset/img_emp/' + $user_img + '.jpg" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['sau_fname'],
                            $initials = $name.match(/\b\w/g) || [];
                        $initials = (($initials.shift() || '') + ($initials.pop() || '')).toUpperCase();
                        $output = '<span class="avatar-initial rounded-circle bg-label-' + $state + '">' + $initials + '</span>';
                    }
                    // Creates full output for row
                    var $row_output =
                        '<div class="d-flex justify-content-start align-items-center">' +
                        '<div class="avatar-wrapper">' +
                        '<div class="avatar me-2">' +
                        $output +
                        '</div>' +
                        '</div>' +
                        '<div class="d-flex flex-column">' +
                        '<span class="emp_name text-truncate">' +
                        $name +
                        '</span>' +
                        '<small class="emp_post text-truncate text-muted">' +
                        $post +
                        '</small>' +
                        '</div>' +
                        '</div>';
                    return $row_output;
                }
            },
        ],
    });
}
function selProductionDetail(wi) {
    var wi = wi;
    var tblAcutalFA = $('#tblAcutalFA').DataTable({
        "destroy": true,
        "ajax": {
            "url": "../production/selActualFA",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = wi;
            },
        },

        "columns": [{
            "data": "LINE_CD"
        },
        {
            "data": "PLAN_DATE"
        },
        {
            "data": "ITEM_CD"
        },
        {
            "data": "SEQ_NO"
        },
        {
            "data": "PLAN_QTY"
        },
        {
            "data": "ACT_QTY"
        },
        {
            "data": "SHIFT_PRD"
        },
        {
            "data": "LOT_NO"
        },
        {
            "data": "PRD_ST_DATE"
        },
        {
            "data": "PRD_END_DATE"
        },
        {
            "data": "WI"

        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["ITEM_CD"] === null) {
                $('td:eq(0)', row).attr('colspan', 4);
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(4)', row).css('background-color', '#9affbe');
                $('td:eq(5)', row).css('background-color', '#66f599');
                $('td:eq(6)', row).attr('colspan', 7);
                $('td:eq(7)', row).css('display', 'none');
                $('td:eq(8)', row).css('display', 'none');
                $('td:eq(9)', row).css('display', 'none');
                $('td:eq(10)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(0)', row).css('font-weight', '700');
                $('td:eq(4)', row).css('font-weight', '700');
                $('td:eq(5)', row).css('font-weight', '700');
                $(row).css("background-color", "rgb(255 255 255)");
                $(row).css("height", "43px");
                $(row).css("color", "black");
                $(row).css("font-size", "15px !important");
                $(row).css("font-weight", "600 !important");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    var tblAcutalExplanner = $('#tblAcutalExplanner').DataTable({
        "destroy": true,
        "ajax": {
            "url": "../production/selActualEX",
            "dataSrc": 'data',
            "data": function (d) {
                d.wi = wi;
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
            "data": "PARTIAL_PRD_NO"
        },
        {
            "data": "ACPT_QTY"
        },
        {
            "data": "OPR_DATE"
        },
        {
            "data": "CREATED_DATE"
        },
        {
            "data": "CREATED_BY"
        },
        {
            "data": "UPDATED_DATE"
        },
        {
            "data": "UPDATED_BY"
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            console.log(data["OPR_DATE"]);
            if (data["OPR_DATE"] === null) {
                $('td:eq(2)', row).attr('colspan', 5);
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(4)', row).css('display', 'none');
                $('td:eq(5)', row).css('display', 'none');
                $('td:eq(6)', row).css('display', 'none');
                $('td:eq(1)', row).css('background-color', '#66f599');
                $('td:eq(0)', row).css('font-weight', '700');
                $('td:eq(1)', row).css('font-weight', '700');
                $(row).css("background-color", "rgb(255 255 255)");
                $(row).css("height", "40px");
                $(row).css("color", "black");
                $(row).css("font-size", "15px !important");
                $(row).css("font-weight", "600");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    $.fn.dataTable.ext.errMode = 'throw';
}
