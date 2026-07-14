$(document).ready(function (e) {
    localStorage.clear();
    const urlParams = new URLSearchParams(window.location.href);
    const Dep = urlParams.get('selDepartment');
    if (Dep) {
        $('#selDepartment').val(Dep);
    }
    $(".wrapper").attr('style', 'display:none');
    if ($("#shwLoading").val() == 1) {
        // alert("wow");
        $("#shwShift").attr('style', 'display:display:inline;');
        $("#shwShiftDetail").attr('style', 'display:display:inline;');
    }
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
function reLoad () {
    $(".wrapper").attr('style', 'display');
}
