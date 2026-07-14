$(async () => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    let selecteddate = urlSearchParams.get('selecteddate');
    let pdname = urlSearchParams.get('pdname');
    let day = urlSearchParams.get('day');

    let currentDate = `${selecteddate}-${zeroPad(day, 2)}`;
    // alert(currentDate);
    $('#selMonth').val(currentDate);
    $('#selDepartment').val(pdname);
    // $('#selLineCode').val(linecd);



    await getLineCode();
    let linecd = $('#selLineCode').val();
    getActualDetail(currentDate, pdname, linecd);
    // alert(currentDate);
    $('#selDepartment').change(async (e) => {
        getLineCode();
    })

    $('#btnSearchActual').click(() => {
        let selecteddate = $('#selMonth').val();
        let pdname = $('#selDepartment').val();
        let linecd = $('#selLineCode').val();
        
        getActualDetail(selecteddate, pdname, linecd);
    })

})

const getActualDetail = async (selecteddate, pdname, linecd) => {
    $(".wrapper").removeClass('d-none');

    const formData = new FormData();
    formData.append('selecteddate', selecteddate);
    formData.append('pdname', pdname);
    formData.append('linecd', linecd);
    const response = await fetch(`${base_url('production/getActualBalance')}`, {
        method: 'POST',
        body: formData
    })
    const data = await response.json();
    $('#tblActualBalanceDetail tbody').empty();

    let tbody = '';
    let sum = {
        plan: 0,
        act: 0
    }
    data?.forEach(elem => {
        tbody += `<tr>
                    <td class="text-center">${elem.line_cd}</td>
                    <td class="text-center">${elem.plan_date}</td>
                    <td class="text-center">${elem.item_cd}</td>
                    <td class="text-center">${elem.seq_no}</td>
                    <td class="text-center">${elem.plan_qty}</td>
                    <td class="text-center">${elem.act_qty}</td>
                    <td class="text-center">${elem.shift}</td>
                    <td class="text-center">${elem.lot_no}</td>
                    <td class="text-center">${elem.start_date}</td>
                    <td class="text-center">${elem.end_date}</td>
                    <td class="text-center">${elem.wi}</td>
                  </tr>`;

        sum.plan += parseInt(elem.plan_qty);
        sum.act += parseInt(elem.act_qty);
    })

    $('#tblActualBalanceDetail tbody').html(tbody);

    $('tfoot tr th:eq(0)').html(linecd)
    $('tfoot tr th:eq(2)').html(sum.plan)
    $('tfoot tr th:eq(3)').html(sum.act)

    $('.wrapper').addClass('d-none');
}

const zeroPad = (num, places) => String(num).padStart(places, '0')

const getLineCode = async () => {
    let dep = $('#selDepartment').val();
    const response = await fetch(`${base_url('production/getLineByPd/')}${dep}`);
    const data = await response.json();
    
    let option = '';
    data?.forEach(element => {
        option += `<option value="${element.line_cd}">${element.line_cd}</option>`
    });
    $('#selLineCode').html(option);
}
function exportBalanceLine()
    {
        var tab_text="<table border='1px'><tr bgcolor=''>";
        var textRange; var j=0;
        tab = document.getElementById('tblActualBalanceDetail'); // id of table
        for(j = 0 ; j < tab.rows.length ; j++) 
        {     
            tab_text=tab_text+tab.rows[j].innerHTML+"</tr>";
            //tab_text=tab_text+"</tr>";
        }
        tab_text=tab_text+"</table>";
        tab_text= tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
        tab_text= tab_text.replace(/<img[^>]*>/gi,""); // remove if u want images in your table
        tab_text= tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

        var ua = window.navigator.userAgent;
        var msie = ua.indexOf("MSIE "); 

        if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./))      // If Internet Explorer
        {
            txtArea1.document.open("txt/html","replace");
            txtArea1.document.write(tab_text);
            txtArea1.document.close();
            txtArea1.focus(); 
            sa=txtArea1.document.execCommand("SaveAs",true,"Say Thanks to Sumit.xls");
        }  
        else                 //other browser not tested on IE 11
            sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));  

        return (sa);
    }