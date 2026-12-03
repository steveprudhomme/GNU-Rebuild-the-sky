import java.io.File;
import java.nio.file.Path;
import javax.xml.XMLConstants;
import javax.xml.parsers.SAXParserFactory;
import org.xml.sax.*;
import org.xml.sax.helpers.DefaultHandler;

/** Validate DITA sources using their declared DTD and the local OASIS grammar tree. */
class ValidateHandbook {
    public static void main(String[] args) throws Exception {
        Path grammar = Path.of(args[0]).toRealPath();
        SAXParserFactory factory = SAXParserFactory.newInstance();
        factory.setValidating(true);
        factory.setNamespaceAware(true);
        for (int i = 1; i < args.length; i++) {
            File file = new File(args[i]);
            XMLReader reader = factory.newSAXParser().getXMLReader();
            reader.setProperty(XMLConstants.ACCESS_EXTERNAL_DTD, "file");
            reader.setErrorHandler(new DefaultHandler() {
                public void error(SAXParseException error) throws SAXException { throw error; }
                public void fatalError(SAXParseException error) throws SAXException { throw error; }
            });
            try (var stream = new java.io.FileInputStream(file)) {
                InputSource source = new InputSource(stream);
                source.setSystemId(grammar.resolve(file.getName()).toUri().toString());
                reader.parse(source);
            } catch (Exception ex) {
                throw new Exception(file + ": " + ex.getMessage(), ex);
            }
        }
        System.out.println("DITA 1.3 DTD OK (" + (args.length - 1) + ")");
    }
}
