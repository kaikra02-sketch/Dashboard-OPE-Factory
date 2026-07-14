$(document).ready(function () {
    localStorage.clear();
    var tblLogPrint = $('#tblLogPrint').DataTable({
        "ajax": {
            "url": "../leader/selectProductionActual",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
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
            "data": "LINE_CD"
        },
        {
            "data": "WORK_ODR_DLV_DATE"
        },
        {
            "data": "WI"
        },
        {
            "data": "seq_no"
        },
        {
            "data": "plan_qty"
        },
        {
            "data": "act_qty"
        },
        {
            "data": "shift_prd"
        },
        {
            "data": "lot_no"
        },
        {
            "data": "prd_st_date"
        },
        {
            "data": "PS_UNIT_NUMERATOR"
        },
        {
            "data": "WI",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.WI === null) {
                        row = '<div></div>';
                    } else {
                        // row = '<button style="color: #00ffbb;background: #ffbf59;border: 1px solid #aaaaaa59;box-shadow: 0px 0px 4px 0px #e8e6e6;margin: 0px 7px;padding: 10px 16px;border-radius: 5px;cursor: pointer;font-size: 14px;font-weight: 600;" type="button" data-bs-toggle="modal" data-bs-target="#Modal_edit" onclick = get_all_data_print(\'' + row.WI + '\',\'' + row.seq_no + '\',\'' + row.shift_prd + '\',\'' + row.actual_date + '\',\'' + row.LINE_CD + '\'); ><i class="fa fa-search"></button>'
                        row = '<button type="button" class="btn btn-warning me-2" style="font-weight:700;" id="btnViewTag" data-bs-toggle="modal" data-bs-target="#mdlTagData" onclick = viewTag(\'' + row.WI + '\',\'' + row.seq_no + '\',\'' + row.shift_prd + '\',\'' + row.actual_date + '\',\'' + row.LINE_CD + '\'); ><span class="menu-icon tf-icons bx bxs-purchase-tag" style="margin-top: -4px;"></span>View</button>';
                    }
                    data = row;
                }
                return data;
            },
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblLogPrint, {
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
$('#btnSearchLogPrint').click(function (e) {
    $('#tblLogPrint').DataTable().clear().draw();
    $('#tblLogPrint').DataTable().ajax.reload();
    return false;
});
function viewTag(wi, seq, shift, actDate, lineCD) {
    $("#spItemCD").html('<span>' + lineCD + '</span>');
    var prdWi = wi;
    var prdSeq = seq;
    var prdShift = shift;
    var prdActualDate = actDate;
    
    var tblViewTag = $('#tblViewTag').DataTable({
        "destroy": true,
        "ajax": {
            "url": "../leader/selectViewTag",
            "dataSrc": 'data',
            "data": function (d) {
                d.prdWi = prdWi;
                d.prdSeq = prdSeq;
                d.prdShift = prdShift;
                d.prdActualDate = prdActualDate;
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
            "data": "wi"
        },
        {
            "data": "qr_detail"
        },
        {
            "data": "seq_no"
        },
        {
            "data": "shift"
        },
        {
            "data": "box_no"
        },
        {
            "data": "print_count"
        },
        {
            "data": "updated_date"
        },
        {
            "data": "log_created_by" 
        },
        ],
    });
    new $.fn.dataTable.FixedHeader(tblViewTag, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
}
