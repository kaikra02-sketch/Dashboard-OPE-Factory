$(document).ready(function () {
    localStorage.clear();
    var tblLossProduction = $('#tblLossProduction').DataTable({
        "lengthMenu": [10, 150, 200, 10000],
        "ajax": {
            "url": "../loss/selLossDetail",
            "dataSrc": 'data',
            "data": function (d) {
                d.selStartDate = $("#selStartDate").val();
                d.selEndDate = $("#selEndDate").val();
                d.selDepartment = $("#selDepartment").val();
                d.selLineCode = $("#selLineCode").val();
                d.selShiftCode = $("#selShiftCode").val();
                d.selLossCode = $("#selLossCode").val();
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
            "data": "item_cd"
        },
        {
            "data": "loss_cd"
        },
        {
            "data": "loss_detail_EN"
        },
        {
            "data": "shift_prd"
        },
        {
            "data": "start_loss"
        },
        {
            "data": "end_loss"
        },
        {
            "data": "loss_time",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.loss_time < 100) {
                        $text = '<span class="badge bg-label-warning me-1"><i class="menu-icon tf-icons bx bx-time" style="margin-top:-4px;"></i>'+ row.loss_time +' Min.</span>';
                    } else {
                        $text = '<span class="badge bg-label-danger me-1"><i class="menu-icon tf-icons bx bx-time" style="margin-top:-4px;"></i>'+ row.loss_time +' Min.</span>';
                    } 
                    row = $text;
                    return row;
                } else {
                    return "data";
                }
            },
        },
        {
            "data": "wi",
            "render": function (data, type, row, meta) {
                if (type === 'display') {
                    if (row.wi !== '9999999999') {
                        data = '<td>' + row.wi + '</td> ';
                    } else {
                        data = '<div>Min.</div>';
                    }
                }
                return data;
            },
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["shift_prd"] === null) {
                $('td:eq(0)', row).css('font-weight', '700');
                // $('td:eq(7)', row).css('font-weight', '600');
                // $('td:eq(7)', row).css('font-size', '14px');
                $('td:eq(7)', row).css('background', 'rgb(255 255 255)');
                $('td:eq(8)', row).css('font-weight', '600');
                $('td:eq(8)', row).css('font-size', '14px');
                $('td:eq(8)', row).css('background', 'rgb(192 231 204)');
                $(row).css("background-color", "rgb(229 229 229)");
                $(row).css("height", "32px");
                $(row).css("color", "white");
                $(row).css("font-size", "12px !important");
                $(row).css("font-weight", "900");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    new $.fn.dataTable.FixedHeader(tblLossProduction, {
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
    });
});
$('#btnSearchDataLoss').click(function (e) {
    $('#tblLossProduction').DataTable().clear().draw();
    $('#tblLossProduction').DataTable().ajax.reload();
    return false;
});
function exportLossProduction() {
    var tab_text = "<table border='1px'><tr bgcolor=''>";
    var textRange;
    var j = 0;
    tab = document.getElementById('tblLossProduction'); // id of table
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
