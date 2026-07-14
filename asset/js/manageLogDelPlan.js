$(document).ready(function () {
    var tblLogDelPlan = $('#tblLogDelPlan').DataTable({
        "ajax": {
            "url": "../administrator/selLogDelPlan",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selEndDate = $("#selEndDate").val();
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
            "data": "PD"
        },
        {
            "data": "LINE_CD"
        },
        {
            "data": "PLAN_DATE"
        },
        {
            "data": "WI"
        },
        {
            "data": "QTY"
        },
        {
            "data": "DEL_DETAIL" ,
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                        row = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bxs-info-circle" style="margin-top:-4px;"></i>'+ row.DEL_DETAIL +'</span>';
                    return row;
                } else {
                    return "data";
                }
            },
        },
        {
            "data": "UPDATE_DATE"
        },
        {
            "data": "FULLNAME"
        },
        ],
        "columnDefs": [
            {
                targets: 7,
                responsivePriority: 4,
                render: function (data, type, full, meta) {
                    var $user_img = full['USERID'],
                        $name = full['USERID'],
                        $post = full['FULLNAME'];
                    if ($user_img) {
                        // For Avatar image
                        var $output = '<img src="../asset/img_emp/' + $user_img + '.jpg" onerror="this.onerror=null; this.src="../asset/img_emp/login.png" alt="Avatar" class="rounded-circle">';
                    } else {
                        // For Avatar badge
                        var stateNum = Math.floor(Math.random() * 6);
                        var states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary'];
                        var $state = states[stateNum],
                            $name = full['sa_fname'],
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
});
$('#btnSearchLogDetail').click(function (e) {
    $('#tblLogDelPlan').DataTable().clear().draw();
    $('#tblLogDelPlan').DataTable().ajax.reload();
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