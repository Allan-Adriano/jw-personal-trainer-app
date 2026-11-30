package __PACKAGE__;

import android.app.Activity;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

/** Recursos locais da prévia Android: preferências e seletor de arquivos do sistema. */
public class JWPreviewModule extends ReactContextBaseJavaModule implements ActivityEventListener {
    private static final int REQUEST_MEDIA = 8026;
    private Promise pending;
    private final ReactApplicationContext context;

    JWPreviewModule(ReactApplicationContext context) {
        super(context);
        this.context = context;
        context.addActivityEventListener(this);
    }
    @Override public String getName() { return "JWPreview"; }

    @ReactMethod public void readState(Promise promise) {
        promise.resolve(context.getSharedPreferences("jw_front_preview", 0).getString("state", null));
    }
    @ReactMethod public void writeState(String value, Promise promise) {
        context.getSharedPreferences("jw_front_preview", 0).edit().putString("state", value).apply();
        promise.resolve(null);
    }
    @ReactMethod public void pickMedia(Promise promise) {
        Activity activity = context.getCurrentActivity();
        if (activity == null) { promise.reject("NO_ACTIVITY", "Abra o aplicativo e tente novamente."); return; }
        if (pending != null) { promise.reject("BUSY", "O seletor já está aberto."); return; }
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/jpeg", "image/png", "image/webp", "video/mp4"});
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
        pending = promise;
        try { activity.startActivityForResult(intent, REQUEST_MEDIA); }
        catch (Exception error) { pending = null; promise.reject("PICKER", error.getMessage()); }
    }
    @Override public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent intent) {
        if (requestCode != REQUEST_MEDIA || pending == null) return;
        Promise promise = pending;
        pending = null;
        if (resultCode != Activity.RESULT_OK || intent == null || intent.getData() == null) { promise.resolve(null); return; }
        Uri uri = intent.getData();
        try {
            try { context.getContentResolver().takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION); }
            catch (SecurityException ignored) { /* Alguns provedores permitem apenas a sessão atual. */ }
            String name = "arquivo";
            long size = 0;
            try (Cursor cursor = context.getContentResolver().query(uri, null, null, null, null)) {
                if (cursor != null && cursor.moveToFirst()) {
                    int nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                    int sizeIndex = cursor.getColumnIndex(OpenableColumns.SIZE);
                    if (nameIndex >= 0) name = cursor.getString(nameIndex);
                    if (sizeIndex >= 0 && !cursor.isNull(sizeIndex)) size = cursor.getLong(sizeIndex);
                }
            }
            WritableMap value = Arguments.createMap();
            value.putString("uri", uri.toString());
            value.putString("name", name);
            value.putDouble("size", size);
            String mime = context.getContentResolver().getType(uri);
            value.putString("mime", mime == null ? "application/octet-stream" : mime);
            promise.resolve(value);
        } catch (Exception error) { promise.reject("FILE", error.getMessage()); }
    }
    @Override public void onNewIntent(Intent intent) { }
}
