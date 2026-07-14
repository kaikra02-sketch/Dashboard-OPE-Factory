$(document).ready(function () {
    localStorage.clear();
    var tblLogTransferExplanner = $('#tblLogTransferExplanner').DataTable({
        "ajax": {
            "url": "../administrator/selLogTransferExp",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
                d.selflagStatus = $("#selflagStatus").val();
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
            "data": "dep_cd"
        },
        {
            "data": "line_cd"
        },
        {
            "data": "wi"
        },
        {
            "data": "actual_qty"
        },
        {
            "data": "transfer_qty",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.transfer_qty != row.actual_qty) {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>' + row.transfer_qty +'</span>';
                    } else {
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>'+row.transfer_qty+'</span>';
                    }
                    return row;
                } else {
                    return "data";
                }
            },
        },
        {
            "data": "check_status",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.check_status == 0 || row.check_status == 1 || row.check_status == 4 || row.check_status == 6) {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>Not Passed</span>';
                    } else if (row.check_status == 7 || row.check_status == 8 || row.check_status == 9) {
                        row = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>Passed</span>';
                    } else if (row.check_status == 5) {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>FAILS</span>';
                    }
                    return row;
                } else {
                    return "data";
                }
            },
        },
        {
            "data": "check_status",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.check_status == 0) {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>EXPJ Status DELETE </span>';
                    } else if (row.check_status == 1) {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>EXPJ Status COMPLETED</span>';
                    } else if (row.check_status == 4) {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>FA Actual 0</span>';
                    } else if (row.check_status == 5) {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>Failed Unexpected</span>';
                    } else if (row.check_status == 6) {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-x" style="margin-top:-4px;"></i>EXPJ & FA Status DELETE</span>';
                    } else if (row.check_status == 7) {
                        $text = '<button id="styleStatusdel" class="cpc-atc-button6" type="button"><span></span>  NORMAL DELETE PLAN</button>';
                    } else if (row.check_status == 8) {
                        $text = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>Data Can Transfer But Adjust Actual</span>';
                    } else if (row.check_status == 9) {
                        $text = '<span class="badge bg-label-success me-1" style="color: #559b2f !important;"><i class="menu-icon tf-icons bx bx-check" style="margin-top:-4px;"></i>Data OK / EXPJ Status NORMAL</span>';
                    }
                    row = $text;
                    return row;
                } else {
                    return "data";
                }
            },
        },
        ],
    });
});
$('#btnSearchLogDetail').click(function (e) {
    $('#tblLogTransferExplanner').DataTable().clear().draw();
    $('#tblLogTransferExplanner').DataTable().ajax.reload();
    return false;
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
            $('select[name="selLineCode"]').empty();
            $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
            $.each(data, function (key, value) {
                $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
            });
        }
    });
});