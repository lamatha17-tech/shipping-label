$(document).ready(function () {
    // Setup jquery.Thailand.js 
    // Bind it to the zipcode field. This allows searching by zipcode, subdistrict, etc.
    // and when selected, it will correctly keep only the zipcode in this field.
    
    $.Thailand({
        $zipcode: $('#receiver-zip'), 
        
        onDataFill: function(data){
            // Append the subdistrict, district, and province to the receiver address box
            let addressBox = $('#receiver-address');
            let currentHtml = addressBox.html();
            
            // Wrap the auto-appended text in a span so we can replace it if user searches again
            let newText = `<span class="auto-address">ต.${data.district} อ.${data.amphoe} จ.${data.province}</span>`;
            
            // If an auto-address span already exists, replace it
            if (currentHtml.includes('auto-address')) {
                currentHtml = currentHtml.replace(/<span class="auto-address">.*?<\/span>/g, newText);
            } 
            // Otherwise, insert it before "ประเทศไทย"
            else if (currentHtml.includes('ประเทศไทย')) {
                currentHtml = currentHtml.replace('ประเทศไทย', newText + '<br>ประเทศไทย');
            } 
            // Fallback
            else {
                currentHtml += `<br>${newText}`;
            }
            
            addressBox.html(currentHtml);
        }
    });

    // Prevent pasted formatting from overriding the template's styles
    $('[contenteditable="true"]').on('paste', function(e) {
        e.preventDefault();
        // Get plain text from clipboard
        let text = (e.originalEvent || e).clipboardData.getData('text/plain');
        // Insert plain text at cursor position
        document.execCommand('insertText', false, text);
    });
});
