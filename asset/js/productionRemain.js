$(document).ready(function () { 
    localStorage.clear();
    var tblProductionRemain = $('#tblProductionRemain').DataTable({
        "ajax": {
            "url": "../production/getProoductionRemain",
            "dataType": 'Json',
            "data": function (d) {
                d.selectStartDate = $("#selStartDate").val();
                d.selectEndDate = $("#selEndDate").val();
                d.selectDepartment = $("#selDepartment").val();
                d.selectLineCode = $("#selLineCode").val();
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
            "data": "ITEM_CD"
        },
        {
            "data": "QTY"
        },
        {
            "data": "ACT_QTY"
        },
        {
            "data": "REMAIN"
        },
        {
            "data": "WI",
            "render": function (data, type, row, meta) {
                if (row.WI == 0) {
                    row = '<h1>NO DATA</h1>'
                } else {
                    row = row.WI
                }
                data = row;
                return data;
            },
        },
        ],
        "createdRow": function (row, data, dataIndex) {
            if (data["ITEM_CD"] === null) {
                $('td:eq(0)', row).attr('colspan', 4);
                $('td:eq(1)', row).css('display', 'none');
                $('td:eq(2)', row).css('display', 'none');
                $('td:eq(3)', row).css('display', 'none');
                $('td:eq(6)', row).attr('colspan', 7);
                $('td:eq(7)', row).css('display', 'none');
                $('td:eq(8)', row).css('display', 'none');
                $('td:eq(9)', row).css('display', 'none');
                $('td:eq(10)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $('td:eq(11)', row).css('display', 'none');
                $(row).css("background-color", "rgb(172 174 176)");
                $(row).css("height", "32px");
                $(row).css("color", "black");
                $(row).css("font-size", "12px !important");
                $(row).css("font-weight", "900");
                $(row).css(" vertical-align", "middle");
                $(row).addClass("warning");
            }
        },
    });
    $.fn.dataTable.ext.errMode = 'throw';
    new $.fn.dataTable.FixedHeader(tblProductionRemain, {
        "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
        "zTop": 1001 // ระยะ z-index ของหัวข้อ
    });
});
$('#btnSearchRemain').click(function (e) {
    $('#tblProductionRemain').DataTable().clear().draw();
    $('#tblProductionRemain').DataTable().ajax.reload();
    return false;
});
function exportRemainProduction() {
    var tab_text = "<table border='1px'><tr bgcolor=''>";
    var textRange;
    var j = 0;
    tab = document.getElementById('tblProductionRemain'); // id of table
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
$(document).ready(function() {
    $('select[name="selDepartment"]').on('change', function() {
        var depCD = $(this).val();
        $.ajax({
            type: "POST",
            url: "../master/lineSelect",
            data: {
                data: depCD
            },
            dataType: 'json',
            success: function(data) {
                console.log(data);
                $('select[name="selLineCode"]').empty();
                $('select[name="selLineCode"]').append('<option selected value="All">All</option>');
                $.each(data, function(key, value) {
                    $('select[name="selLineCode"]').append('<option value="' + value.line_cd + '">' + value.line_cd + '</option>');
                });
            }
        });
    });
});